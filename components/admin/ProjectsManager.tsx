'use client';

import { useState } from 'react';
import { CheckCircle2, Pencil, Plus, Trash2, X } from 'lucide-react';
import { PROJECT_CATEGORY_META } from '@/data/initialData';
import { ALLOWED_CATEGORIES, validateProjectInput } from '@/lib/portfolio-utils';
import { getSupabaseClient } from '@/lib/supabase';
import type { ProjectCategory, WelfareProject } from '@/types/portfolio';

interface ProjectsManagerProps {
  projects: WelfareProject[];
  mode: 'supabase' | 'local';
  authToken: string | null;
  onChange: (projects: WelfareProject[]) => void;
}

interface ProjectFormState {
  title: string;
  description: string;
  category: ProjectCategory;
  metric: string;
  location: string;
}

const EMPTY_FORM: ProjectFormState = {
  title: '',
  description: '',
  category: 'welfare',
  metric: '',
  location: 'ڈجکوٹ',
};

export default function ProjectsManager({
  projects,
  mode,
  authToken,
  onChange,
}: ProjectsManagerProps) {
  const [form, setForm] = useState<ProjectFormState>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState<'all' | ProjectCategory>('all');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  const visibleProjects =
    filterCategory === 'all'
      ? projects
      : projects.filter((item) => item.category === filterCategory);

  const startEdit = (project: WelfareProject) => {
    setEditingId(project.id);
    setForm({
      title: project.title,
      description: project.description,
      category: project.category,
      metric: project.metric || '',
      location: project.location || '',
    });
    setFeedback(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFeedback(null);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setFeedback(null);

    const validation = validateProjectInput(form);
    if (!validation.ok || !validation.data) {
      setFeedback({ type: 'error', text: validation.error || 'درست تفصیلات درج کریں۔' });
      return;
    }

    setBusy(true);
    try {
      if (mode === 'supabase') {
        const supabase = getSupabaseClient();
        if (!supabase) {
          setFeedback({ type: 'error', text: 'Supabase دستیاب نہیں ہے۔' });
          return;
        }

        if (editingId) {
          const { data, error } = await supabase
            .from('projects')
            .update({
              ...validation.data,
              updated_at: new Date().toISOString(),
            })
            .eq('id', editingId)
            .select()
            .single();

          if (error || !data) {
            setFeedback({ type: 'error', text: 'منصوبہ اپ ڈیٹ کرنے میں ناکامی ہوئی۔' });
            return;
          }

          onChange(
            projects.map((item) => (item.id === editingId ? (data as WelfareProject) : item))
          );
          setFeedback({ type: 'success', text: 'منصوبے کی تفصیلات اپ ڈیٹ ہو گئیں۔' });
          cancelEdit();
        } else {
          const { data, error } = await supabase
            .from('projects')
            .insert({
              ...validation.data,
              sort_order: projects.length + 1,
            })
            .select()
            .single();

          if (error || !data) {
            setFeedback({ type: 'error', text: 'نیا منصوبہ شامل کرنے میں ناکامی ہوئی۔' });
            return;
          }

          onChange([data as WelfareProject, ...projects]);
          setForm(EMPTY_FORM);
          setFeedback({ type: 'success', text: 'نیا فلاحی منصوبہ کامیابی سے شامل کر دیا گیا۔' });
        }
      } else {
        if (editingId) {
          const res = await fetch('/api/portfolio', {
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json',
              ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
            },
            body: JSON.stringify({
              entity: 'project',
              id: editingId,
              payload: validation.data,
            }),
          });
          const data = (await res.json()) as {
            ok?: boolean;
            project?: WelfareProject;
            error?: string;
          };
          if (!res.ok || !data.ok || !data.project) {
            setFeedback({ type: 'error', text: data.error || 'اپ ڈیٹ میں ناکامی ہوئی۔' });
            return;
          }
          onChange(
            projects.map((item) => (item.id === editingId ? data.project! : item))
          );
          setEditingId(null);
          setForm(EMPTY_FORM);
          setFeedback({ type: 'success', text: 'منصوبے کی تفصیلات اپ ڈیٹ ہو گئیں۔' });
        } else {
          const res = await fetch('/api/portfolio', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
            },
            body: JSON.stringify({
              entity: 'project',
              payload: validation.data,
            }),
          });
          const data = (await res.json()) as {
            ok?: boolean;
            project?: WelfareProject;
            error?: string;
          };
          if (!res.ok || !data.ok || !data.project) {
            setFeedback({ type: 'error', text: data.error || 'نیا منصوبہ شامل نہیں ہو سکا۔' });
            return;
          }
          onChange([data.project, ...projects]);
          setForm(EMPTY_FORM);
          setFeedback({ type: 'success', text: 'نیا فلاحی منصوبہ کامیابی سے شامل کر دیا گیا۔' });
        }
      }
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id: string) => {
    setFeedback(null);
    setBusy(true);
    try {
      if (mode === 'supabase') {
        const supabase = getSupabaseClient();
        if (!supabase) return;
        const { error } = await supabase.from('projects').delete().eq('id', id);
        if (error) {
          setFeedback({ type: 'error', text: 'منصوبہ حذف کرنے میں ناکامی ہوئی۔' });
          return;
        }
      } else {
        const res = await fetch(`/api/portfolio?entity=project&id=${encodeURIComponent(id)}`, {
          method: 'DELETE',
          headers: authToken ? { Authorization: `Bearer ${authToken}` } : {},
        });
        if (!res.ok) {
          setFeedback({ type: 'error', text: 'منصوبہ حذف کرنے میں ناکامی ہوئی۔' });
          return;
        }
      }

      if (editingId === id) {
        cancelEdit();
      }
      onChange(projects.filter((item) => item.id !== id));
      setFeedback({ type: 'success', text: 'منصوبہ فہرست سے حذف کر دیا گیا۔' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-8 text-right">
      {feedback && (
        <div
          role={feedback.type === 'error' ? 'alert' : 'status'}
          className={`p-4 rounded-xl border text-sm leading-[2.1] flex items-center gap-2.5 ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          {feedback.type === 'success' && (
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Add / Edit Project Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-[#064E3B]/12 shadow-sm p-6 space-y-5"
      >
        <div className="flex items-center justify-between border-b border-[#064E3B]/10 pb-3">
          <h2 className="text-lg font-bold text-[#064E3B] leading-[2]">
            {editingId ? 'منصوبہ ترمیم کریں' : 'نیا فلاحی منصوبہ شامل کریں'}{' '}
            <span className="font-latin text-xs font-normal text-[#556660]">
              ({editingId ? 'Edit Project' : 'Add New Project'})
            </span>
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#556660] hover:text-[#064E3B]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>منسوخ</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="project-title"
              className="block text-sm font-semibold text-[#1A2421] mb-1 leading-[2]"
            >
              منصوبے کا عنوان <span className="font-latin text-xs text-[#6A7B75]">(Title)</span>
            </label>
            <input
              id="project-title"
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="مثال: نیا واٹر فلٹریشن پلانٹ"
              className="w-full px-4 py-2.5 rounded-xl border border-[#064E3B]/20 bg-[#FAF8F5] focus:bg-white focus:border-[#064E3B] focus:outline-none text-sm leading-[2]"
            />
          </div>

          <div>
            <label
              htmlFor="project-category"
              className="block text-sm font-semibold text-[#1A2421] mb-1 leading-[2]"
            >
              شعبہ / کیٹیگری{' '}
              <span className="font-latin text-xs text-[#6A7B75]">(Category)</span>
            </label>
            <select
              id="project-category"
              value={form.category}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, category: e.target.value as ProjectCategory }))
              }
              className="w-full px-4 py-2.5 rounded-xl border border-[#064E3B]/20 bg-[#FAF8F5] focus:bg-white focus:border-[#064E3B] focus:outline-none text-sm leading-[2]"
            >
              {ALLOWED_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {PROJECT_CATEGORY_META[cat].labelUr}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="project-location"
              className="block text-sm font-semibold text-[#1A2421] mb-1 leading-[2]"
            >
              مقام <span className="font-latin text-xs text-[#6A7B75]">(Location)</span>
            </label>
            <input
              id="project-location"
              type="text"
              value={form.location}
              onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
              placeholder="ڈجکوٹ / چک نمبر"
              className="w-full px-4 py-2.5 rounded-xl border border-[#064E3B]/20 bg-white focus:border-[#064E3B] focus:outline-none text-sm leading-[2]"
            />
          </div>

          <div>
            <label
              htmlFor="project-metric"
              className="block text-sm font-semibold text-[#1A2421] mb-1 leading-[2]"
            >
              نمایاں تعداد یا اثر{' '}
              <span className="font-latin text-xs text-[#6A7B75]">(Highlight Metric)</span>
            </label>
            <input
              id="project-metric"
              type="text"
              value={form.metric}
              onChange={(e) => setForm((prev) => ({ ...prev, metric: e.target.value }))}
              placeholder="مثال: 500 مستحقین"
              className="w-full px-4 py-2.5 rounded-xl border border-[#064E3B]/20 bg-white focus:border-[#064E3B] focus:outline-none text-sm leading-[2]"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="project-description"
            className="block text-sm font-semibold text-[#1A2421] mb-1 leading-[2]"
          >
            مکمل تفصیل{' '}
            <span className="font-latin text-xs text-[#6A7B75]">(Description)</span>
          </label>
          <textarea
            id="project-description"
            rows={3}
            required
            value={form.description}
            onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
            placeholder="منصوبے کی مکمل اردو تفصیل یہاں درج کریں..."
            className="w-full px-4 py-2.5 rounded-xl border border-[#064E3B]/20 bg-white focus:border-[#064E3B] focus:outline-none text-sm leading-[2.2]"
          />
        </div>

        <div className="flex items-center justify-end gap-3">
          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              className="px-5 py-2.5 rounded-xl border border-[#064E3B]/20 text-sm font-medium text-[#2C3B36] hover:bg-white leading-[2]"
            >
              منسوخ کریں (Cancel)
            </button>
          )}
          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#064E3B] hover:bg-[#047857] disabled:opacity-60 text-white font-semibold text-sm transition-colors leading-[2]"
          >
            <Plus className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
            <span>
              {busy
                ? 'محفوظ ہو رہا ہے...'
                : editingId
                ? 'تبدیلیاں محفوظ کریں (Update)'
                : 'منصوبہ شامل کریں (Add Project)'}
            </span>
          </button>
        </div>
      </form>

      {/* Filter & List of Existing Projects */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <h3 className="text-lg font-bold text-[#064E3B] leading-[2]">
            موجودہ فلاحی منصوبے{' '}
            <span className="font-latin tabular-nums text-sm font-semibold text-[#B8860B]">
              ({visibleProjects.length})
            </span>
          </h3>

          <select
            aria-label="کیٹیگری کے مطابق فلٹر کریں"
            value={filterCategory}
            onChange={(e) =>
              setFilterCategory(e.target.value as 'all' | ProjectCategory)
            }
            className="px-3.5 py-2 rounded-xl border border-[#064E3B]/20 bg-white text-sm leading-[2]"
          >
            <option value="all">سب کیٹیگریز (All)</option>
            {ALLOWED_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {PROJECT_CATEGORY_META[cat].labelUr}
              </option>
            ))}
          </select>
        </div>

        <div className="divide-y divide-[#064E3B]/10 border border-[#064E3B]/12 rounded-2xl bg-white overflow-hidden">
          {visibleProjects.map((project) => (
            <div
              key={project.id}
              className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:bg-[#FAF8F5]/70 transition-colors"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#B8860B] font-semibold leading-[2]">
                  <span>{PROJECT_CATEGORY_META[project.category].labelUr}</span>
                  {project.location && (
                    <>
                      <span aria-hidden="true" className="text-[#064E3B]/30">
                        ·
                      </span>
                      <span className="text-[#556660] font-normal">{project.location}</span>
                    </>
                  )}
                  {project.metric && (
                    <>
                      <span aria-hidden="true" className="text-[#064E3B]/30">
                        ·
                      </span>
                      <span className="text-[#064E3B]">{project.metric}</span>
                    </>
                  )}
                </div>
                <p className="text-base font-bold text-[#064E3B] leading-[2.1]">
                  {project.title}
                </p>
                <p className="text-sm text-[#4A5C56] leading-[2.2] mt-0.5">
                  {project.description}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => startEdit(project)}
                  aria-label={`ترمیم کریں: ${project.title}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#064E3B]/20 text-xs font-medium text-[#064E3B] hover:bg-[#F3EFE7] transition-colors leading-[2]"
                >
                  <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>ترمیم</span>
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => handleDelete(project.id)}
                  aria-label={`حذف کریں: ${project.title}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 text-xs font-medium text-red-700 hover:bg-red-50 transition-colors leading-[2]"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>حذف</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
