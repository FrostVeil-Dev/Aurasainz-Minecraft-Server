import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  LogIn,
  LogOut,
  MessageSquarePlus,
  Pencil,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import {
  ADMIN_EMAIL,
  auth,
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutUser,
} from '../firebase';
import {
  SUGGESTION_CATEGORIES,
  SUGGESTION_LIMITS,
  validateSuggestionDraft,
  type SuggestionCategory,
} from '../utils/serverLogic';
import { useScrollReveal } from '../utils/useScrollReveal';

export type SuggestionStatus = 'open' | 'planned' | 'completed' | 'closed';

export interface SuggestionRecord {
  id: string;
  title: string;
  description: string;
  category: SuggestionCategory;
  authorUid: string;
  authorName: string;
  status: SuggestionStatus;
  visibility: 'public' | 'hidden';
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

const CATEGORY_LABELS: Record<'all' | SuggestionCategory, string> = {
  all: 'All Ideas',
  gameplay: 'Gameplay',
  economy: 'Economy',
  events: 'Events',
  ranks: 'Ranks',
  other: 'Other',
};

const STATUS_LABELS: Record<SuggestionStatus, string> = {
  open: 'Open',
  planned: 'Planned',
  completed: 'Completed',
  closed: 'Closed',
};

const STATUS_COLORS: Record<SuggestionStatus, string> = {
  open: 'text-[#35E6A1]',
  planned: 'text-[#B894FF]',
  completed: 'text-sky-300',
  closed: 'text-[#9B9FB4]',
};

function formatDate(ts: Timestamp | null): string {
  if (!ts || typeof ts.toDate !== 'function') return 'Just now';
  try {
    return ts.toDate().toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return 'Recently';
  }
}

function getFriendlyErrorMessage(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.toLowerCase().includes('quota exceeded')) {
    return 'Daily database quota has been reached. It resets at midnight Pacific time.';
  }
  if (raw.toLowerCase().includes('popup-closed-by-user')) {
    return 'Sign-in window was closed before completing authentication.';
  }
  if (raw.toLowerCase().includes('permission')) {
    return 'You do not have permission for this action. Make sure you are signed in with a verified Google account.';
  }
  return 'Could not complete that request right now. Please try again.';
}

interface SuggestionBoxSectionProps {
  sectionId?: string;
}

export function SuggestionBoxSection({
  sectionId = 'suggestions-section',
}: SuggestionBoxSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [suggestions, setSuggestions] = useState<SuggestionRecord[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<'all' | SuggestionCategory>('all');

  // Form state
  const [authorName, setAuthorName] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<SuggestionCategory>('gameplay');
  const [description, setDescription] = useState('');
  const [formErrors, setFormErrors] = useState<{
    title?: string;
    description?: string;
    category?: string;
    authorName?: string;
  }>({});
  const [submitting, setSubmitting] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'error'; text: string } | null>(
    null,
  );

  // Edit & delete inline state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editCategory, setEditCategory] = useState<SuggestionCategory>('gameplay');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [actionBusyId, setActionBusyId] = useState<string | null>(null);

  const isAdmin =
    Boolean(user?.emailVerified) && user?.email === ADMIN_EMAIL;

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (nextUser?.displayName) {
        setAuthorName((prev) => prev || nextUser.displayName!.slice(0, 32));
      }
    });
    return unsubscribe;
  }, []);

  // Subscribe to published public suggestions (no orderBy paired with IN filter to avoid missing composite index)
  useEffect(() => {
    if (!authReady) return;
    setLoadingList(true);
    setLoadError(null);

    const path = 'suggestions';
    const q = query(
      collection(db, path),
      where('visibility', '==', 'public'),
      where('status', 'in', ['open', 'planned', 'completed']),
      limit(30),
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const docs: SuggestionRecord[] = snapshot.docs.map((snap) => {
          const data = snap.data();
          return {
            id: snap.id,
            title: String(data.title ?? ''),
            description: String(data.description ?? ''),
            category: (SUGGESTION_CATEGORIES as readonly string[]).includes(data.category)
              ? (data.category as SuggestionCategory)
              : 'other',
            authorUid: String(data.authorUid ?? ''),
            authorName: String(data.authorName ?? 'Player'),
            status: (['open', 'planned', 'completed', 'closed'] as const).includes(
              data.status,
            )
              ? (data.status as SuggestionStatus)
              : 'open',
            visibility: data.visibility === 'hidden' ? 'hidden' : 'public',
            createdAt: data.createdAt ?? null,
            updatedAt: data.updatedAt ?? null,
          };
        });

        docs.sort((a, b) => {
          const timeA = a.createdAt?.toMillis?.() ?? Date.now();
          const timeB = b.createdAt?.toMillis?.() ?? Date.now();
          return timeB - timeA;
        });

        setSuggestions(docs);
        setLoadingList(false);
      },
      (error) => {
        setLoadingList(false);
        setLoadError(getFriendlyErrorMessage(error));
        try {
          handleFirestoreError(error, OperationType.LIST, path);
        } catch {
          // Already logged structured error inside handleFirestoreError; keep UI friendly
        }
      },
    );

    return unsubscribe;
  }, [authReady]);

  const filteredSuggestions = useMemo(() => {
    if (activeCategory === 'all') return suggestions;
    return suggestions.filter((item) => item.category === activeCategory);
  }, [suggestions, activeCategory]);

  const handleGoogleSignIn = async () => {
    setAuthBusy(true);
    setFeedback(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setFeedback({ kind: 'error', text: getFriendlyErrorMessage(err) });
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    setFeedback(null);
    try {
      await signOutUser();
    } catch (err) {
      setFeedback({ kind: 'error', text: getFriendlyErrorMessage(err) });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!user) {
      setFeedback({
        kind: 'error',
        text: 'Sign in with Google first to post a suggestion.',
      });
      return;
    }

    const validation = validateSuggestionDraft({
      title,
      description,
      category,
      authorName: authorName || user.displayName || 'Player',
    });

    if (!validation.valid) {
      setFormErrors(validation.errors);
      return;
    }

    setFormErrors({});
    setSubmitting(true);

    const path = 'suggestions';
    try {
      await addDoc(collection(db, path), {
        title: validation.sanitized.title,
        description: validation.sanitized.description,
        category: validation.sanitized.category,
        authorUid: user.uid,
        authorName: validation.sanitized.authorName,
        status: 'open',
        visibility: 'public',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setTitle('');
      setDescription('');
      setFeedback({
        kind: 'success',
        text: 'Suggestion posted! Everyone can now view it on the community board.',
      });
    } catch (err) {
      setFeedback({ kind: 'error', text: getFriendlyErrorMessage(err) });
      try {
        handleFirestoreError(err, OperationType.CREATE, path);
      } catch {
        // Keep friendly UI banner visible instead of crashing whole app
      }
    } finally {
      setSubmitting(false);
    }
  };

  const startEditing = (item: SuggestionRecord) => {
    setEditingId(item.id);
    setEditTitle(item.title);
    setEditDescription(item.description);
    setEditCategory(item.category);
    setFeedback(null);
  };

  const handleSaveEdit = async (item: SuggestionRecord) => {
    if (!user) return;
    const validation = validateSuggestionDraft({
      title: editTitle,
      description: editDescription,
      category: editCategory,
      authorName: item.authorName,
    });
    if (!validation.valid) {
      setFeedback({
        kind: 'error',
        text:
          validation.errors.title ||
          validation.errors.description ||
          validation.errors.category ||
          'Check your edited suggestion fields.',
      });
      return;
    }

    setActionBusyId(item.id);
    setFeedback(null);
    const path = `suggestions/${item.id}`;
    try {
      await updateDoc(doc(db, 'suggestions', item.id), {
        title: validation.sanitized.title,
        description: validation.sanitized.description,
        category: validation.sanitized.category,
        updatedAt: serverTimestamp(),
      });
      setEditingId(null);
      setFeedback({ kind: 'success', text: 'Suggestion updated.' });
    } catch (err) {
      setFeedback({ kind: 'error', text: getFriendlyErrorMessage(err) });
      try {
        handleFirestoreError(err, OperationType.UPDATE, path);
      } catch {
        // Logged above
      }
    } finally {
      setActionBusyId(null);
    }
  };

  const handleAdminStatusChange = async (
    item: SuggestionRecord,
    nextStatus: SuggestionStatus,
  ) => {
    if (!isAdmin) return;
    setActionBusyId(item.id);
    setFeedback(null);
    const path = `suggestions/${item.id}`;
    try {
      await updateDoc(doc(db, 'suggestions', item.id), {
        status: nextStatus,
        visibility: item.visibility,
        updatedAt: serverTimestamp(),
      });
      setFeedback({
        kind: 'success',
        text: `Updated status to ${STATUS_LABELS[nextStatus]}.`,
      });
    } catch (err) {
      setFeedback({ kind: 'error', text: getFriendlyErrorMessage(err) });
      try {
        handleFirestoreError(err, OperationType.UPDATE, path);
      } catch {
        // Logged above
      }
    } finally {
      setActionBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!user) return;
    setActionBusyId(id);
    setFeedback(null);
    const path = `suggestions/${id}`;
    try {
      await deleteDoc(doc(db, 'suggestions', id));
      setConfirmDeleteId(null);
      setFeedback({ kind: 'success', text: 'Suggestion removed.' });
    } catch (err) {
      setFeedback({ kind: 'error', text: getFriendlyErrorMessage(err) });
      try {
        handleFirestoreError(err, OperationType.DELETE, path);
      } catch {
        // Logged above
      }
    } finally {
      setActionBusyId(null);
    }
  };

  return (
    <section
      id={sectionId}
      ref={ref}
      aria-labelledby={`${sectionId}-heading`}
      className={`border-t border-white/[0.06] bg-[#0B0C14]/70 py-20 sm:py-24 reveal-item ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#35E6A1]">Player Feedback</p>
          <h2
            id={`${sectionId}-heading`}
            className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Suggestion Box
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#9B9FB4]">
            Share ideas for new events, economy tweaks, enchantments, or rank perks.
            Every posted suggestion is saved for the entire community to review.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Submission Form */}
          <div className="glass-panel rounded-2xl p-6 sm:p-7 lg:col-span-5">
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2.5">
                <MessageSquarePlus className="h-5 w-5 text-[#B894FF]" />
                <h3 className="font-display text-lg font-semibold text-white">
                  Submit an Idea
                </h3>
              </div>
              {user && (
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9B9FB4] transition-colors hover:text-white"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign out
                </button>
              )}
            </div>

            {!user ? (
              <div className="py-8">
                <p className="text-sm leading-relaxed text-[#C9CDE0]">
                  Sign in with Google to post a suggestion and prevent spam. Browsing
                  community ideas is always open to everyone.
                </p>
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={authBusy}
                  className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#9565FF] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#824EFF] disabled:opacity-60"
                >
                  <LogIn className="h-4 w-4" />
                  {authBusy ? 'Signing in...' : 'Sign in with Google to Post'}
                </button>
                {feedback && (
                  <p
                    role="alert"
                    className={`mt-4 flex items-start gap-2 rounded-xl border p-3 text-xs leading-relaxed ${
                      feedback.kind === 'error'
                        ? 'border-amber-400/30 bg-amber-500/10 text-amber-200'
                        : 'border-[#35E6A1]/30 bg-[#35E6A1]/10 text-[#D7FBEF]'
                    }`}
                  >
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{feedback.text}</span>
                  </p>
                )}
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor={`${sectionId}-author`}
                    className="block text-xs font-medium text-[#D2D5E6]"
                  >
                    In-Game Name or Display Name
                  </label>
                  <input
                    id={`${sectionId}-author`}
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    maxLength={SUGGESTION_LIMITS.authorNameMax}
                    placeholder="e.g. Steve_Builder"
                    className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#080910] px-3.5 py-2.5 text-sm text-white placeholder-[#686D84] focus:border-[#9565FF] focus:outline-none"
                  />
                  {formErrors.authorName && (
                    <p role="alert" className="mt-1 text-xs text-amber-300">
                      {formErrors.authorName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={`${sectionId}-title`}
                    className="block text-xs font-medium text-[#D2D5E6]"
                  >
                    Suggestion Title
                  </label>
                  <input
                    id={`${sectionId}-title`}
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    maxLength={SUGGESTION_LIMITS.titleMax}
                    placeholder="e.g. Weekly fishing contest at spawn"
                    className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#080910] px-3.5 py-2.5 text-sm text-white placeholder-[#686D84] focus:border-[#9565FF] focus:outline-none"
                  />
                  {formErrors.title && (
                    <p role="alert" className="mt-1 text-xs text-amber-300">
                      {formErrors.title}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={`${sectionId}-category`}
                    className="block text-xs font-medium text-[#D2D5E6]"
                  >
                    Category
                  </label>
                  <select
                    id={`${sectionId}-category`}
                    value={category}
                    onChange={(e) => setCategory(e.target.value as SuggestionCategory)}
                    className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#080910] px-3.5 py-2.5 text-sm text-white focus:border-[#9565FF] focus:outline-none"
                  >
                    {SUGGESTION_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {CATEGORY_LABELS[cat]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor={`${sectionId}-description`}
                      className="block text-xs font-medium text-[#D2D5E6]"
                    >
                      Details
                    </label>
                    <span className="font-mono text-[11px] text-[#9B9FB4] tabular-nums">
                      {description.length}/{SUGGESTION_LIMITS.descriptionMax}
                    </span>
                  </div>
                  <textarea
                    id={`${sectionId}-description`}
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    maxLength={SUGGESTION_LIMITS.descriptionMax}
                    placeholder="Explain how your idea works and why players would enjoy it."
                    className="mt-1.5 w-full resize-y rounded-lg border border-white/12 bg-[#080910] px-3.5 py-2.5 text-sm leading-relaxed text-white placeholder-[#686D84] focus:border-[#9565FF] focus:outline-none"
                  />
                  {formErrors.description && (
                    <p role="alert" className="mt-1 text-xs text-amber-300">
                      {formErrors.description}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#9565FF] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#824EFF] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'Posting...' : 'Post Suggestion'}
                </button>

                {feedback && (
                  <p
                    role="status"
                    className={`flex items-start gap-2 rounded-xl border p-3 text-xs leading-relaxed ${
                      feedback.kind === 'error'
                        ? 'border-amber-400/30 bg-amber-500/10 text-amber-200'
                        : 'border-[#35E6A1]/30 bg-[#35E6A1]/10 text-[#D7FBEF]'
                    }`}
                  >
                    {feedback.kind === 'success' ? (
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#35E6A1]" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>{feedback.text}</span>
                  </p>
                )}
              </form>
            )}
          </div>

          {/* Live Suggestions Feed */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Filter suggestions by category"
                className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#10111B] p-1"
              >
                {(['all', ...SUGGESTION_CATEGORIES] as const).map((cat) => {
                  const selected = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      onClick={() => setActiveCategory(cat)}
                      className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                        selected
                          ? 'bg-[#9565FF] text-white'
                          : 'text-[#9B9FB4] hover:text-white'
                      }`}
                    >
                      {CATEGORY_LABELS[cat]}
                    </button>
                  );
                })}
              </div>

              <span className="font-mono text-xs text-[#9B9FB4] tabular-nums">
                {filteredSuggestions.length}{' '}
                {filteredSuggestions.length === 1 ? 'idea' : 'ideas'}
              </span>
            </div>

            {loadError ? (
              <div className="glass-panel mt-5 rounded-2xl border-amber-400/30 p-8 text-center">
                <AlertCircle className="mx-auto h-7 w-7 text-amber-300" />
                <p className="mt-3 text-sm font-medium text-white">
                  Unable to load suggestions
                </p>
                <p className="mt-1 text-xs text-[#9B9FB4]">{loadError}</p>
              </div>
            ) : loadingList ? (
              <div className="mt-5 space-y-4" aria-label="Loading suggestions">
                {[1, 2].map((n) => (
                  <div
                    key={n}
                    className="h-32 animate-pulse rounded-2xl border border-white/[0.06] bg-[#10111B]/70"
                  />
                ))}
              </div>
            ) : filteredSuggestions.length === 0 ? (
              <div className="glass-panel mt-5 rounded-2xl p-10 text-center">
                <MessageSquarePlus
                  className="mx-auto h-8 w-8 text-[#9B9FB4]/45"
                  strokeWidth={1.5}
                />
                <h3 className="mt-3 font-display text-lg font-semibold text-white">
                  {activeCategory === 'all'
                    ? 'No suggestions posted yet'
                    : `No ${CATEGORY_LABELS[activeCategory].toLowerCase()} suggestions yet`}
                </h3>
                <p className="mt-1.5 text-sm text-[#9B9FB4]">
                  Be the first player to suggest an idea for Aurasianz SMP.
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                {filteredSuggestions.map((item) => {
                  const isOwner = Boolean(user && user.uid === item.authorUid);
                  const isEditing = editingId === item.id;
                  const busy = actionBusyId === item.id;

                  return (
                    <article
                      key={item.id}
                      className="glass-panel rounded-2xl p-5 sm:p-6"
                    >
                      {isEditing ? (
                        <div className="space-y-3">
                          <input
                            type="text"
                            aria-label="Edit suggestion title"
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            maxLength={SUGGESTION_LIMITS.titleMax}
                            className="w-full rounded-lg border border-white/15 bg-[#080910] px-3 py-2 text-sm text-white focus:border-[#9565FF] focus:outline-none"
                          />
                          <select
                            aria-label="Edit suggestion category"
                            value={editCategory}
                            onChange={(e) =>
                              setEditCategory(e.target.value as SuggestionCategory)
                            }
                            className="rounded-lg border border-white/15 bg-[#080910] px-3 py-1.5 text-xs text-white focus:border-[#9565FF] focus:outline-none"
                          >
                            {SUGGESTION_CATEGORIES.map((cat) => (
                              <option key={cat} value={cat}>
                                {CATEGORY_LABELS[cat]}
                              </option>
                            ))}
                          </select>
                          <textarea
                            rows={3}
                            aria-label="Edit suggestion description"
                            value={editDescription}
                            onChange={(e) => setEditDescription(e.target.value)}
                            maxLength={SUGGESTION_LIMITS.descriptionMax}
                            className="w-full rounded-lg border border-white/15 bg-[#080910] px-3 py-2 text-sm text-white focus:border-[#9565FF] focus:outline-none"
                          />
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => handleSaveEdit(item)}
                              className="rounded-lg bg-[#9565FF] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#824EFF] disabled:opacity-60"
                            >
                              Save Changes
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingId(null)}
                              className="inline-flex items-center gap-1 rounded-lg border border-white/12 px-3 py-1.5 text-xs text-[#9B9FB4] hover:text-white"
                            >
                              <X className="h-3.5 w-3.5" />
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9B9FB4]">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className={STATUS_COLORS[item.status]}>
                                {STATUS_LABELS[item.status]}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{CATEGORY_LABELS[item.category]}</span>
                              <span aria-hidden="true">·</span>
                              <span>By {item.authorName}</span>
                              <span aria-hidden="true">·</span>
                              <span>{formatDate(item.createdAt)}</span>
                            </div>

                            {(isOwner || isAdmin) && (
                              <div className="flex items-center gap-2">
                                {isAdmin && (
                                  <select
                                    aria-label={`Set status for ${item.title}`}
                                    value={item.status}
                                    disabled={busy}
                                    onChange={(e) =>
                                      handleAdminStatusChange(
                                        item,
                                        e.target.value as SuggestionStatus,
                                      )
                                    }
                                    className="rounded-md border border-white/12 bg-[#080910] px-2 py-1 text-[11px] text-[#F4F4F8]"
                                  >
                                    <option value="open">Open</option>
                                    <option value="planned">Planned</option>
                                    <option value="completed">Completed</option>
                                    <option value="closed">Closed</option>
                                  </select>
                                )}
                                {isOwner && item.status !== 'closed' && (
                                  <button
                                    type="button"
                                    onClick={() => startEditing(item)}
                                    aria-label={`Edit suggestion ${item.title}`}
                                    className="rounded-md border border-white/10 p-1.5 text-[#9B9FB4] hover:border-white/25 hover:text-white"
                                  >
                                    <Pencil className="h-3.5 w-3.5" />
                                  </button>
                                )}
                                {confirmDeleteId === item.id ? (
                                  <div className="flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      disabled={busy}
                                      onClick={() => handleDelete(item.id)}
                                      className="rounded-md bg-red-500/85 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-red-500"
                                    >
                                      Confirm
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteId(null)}
                                      className="text-[11px] text-[#9B9FB4] hover:text-white"
                                    >
                                      Keep
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId(item.id)}
                                    aria-label={`Delete suggestion ${item.title}`}
                                    className="rounded-md border border-white/10 p-1.5 text-[#9B9FB4] hover:border-red-400/50 hover:text-red-300"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                )}
                              </div>
                            )}
                          </div>

                          <h3 className="mt-3 font-display text-lg font-semibold text-white">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-[#B9BDD1]">
                            {item.description}
                          </p>
                        </>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
