import { c as createLucideIcon, r as reactExports, t as useComposedRefs, _ as useControllableState, j as jsxRuntimeExports, a2 as Primitive, v as composeEventHandlers, ap as useSize, x as createContextScope, y as cn, P as useIsAdmin, aq as useSiteContent, ar as useUpdateSiteContent, as as PenLine, at as FileText, au as MessageSquare, C as COLORS, S as Skeleton } from "./index-D0QawFnN.js";
import { S as SectionHeader } from "./SectionHeader-DLBpXGHC.js";
import { I as Input, L as Label, u as ue } from "./index-EU1M18xZ.js";
import { u as usePrevious } from "./index-Dl0nRPPR.js";
import { T as Textarea } from "./textarea-BusaDrqr.js";
import { T as TriangleAlert } from "./triangle-alert-BiVfZyPu.js";
import { L as Lock } from "./lock-KKGCzKNt.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
];
const Save = createLucideIcon("save", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
      key: "ftymec"
    }
  ],
  ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2", key: "158x01" }]
];
const Video = createLucideIcon("video", __iconNode);
var SWITCH_NAME = "Switch";
var [createSwitchContext] = createContextScope(SWITCH_NAME);
var [SwitchProvider, useSwitchContext] = createSwitchContext(SWITCH_NAME);
var Switch$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeSwitch,
      name,
      checked: checkedProp,
      defaultChecked,
      required,
      disabled,
      value = "on",
      onCheckedChange,
      form,
      ...switchProps
    } = props;
    const [button, setButton] = reactExports.useState(null);
    const composedRefs = useComposedRefs(forwardedRef, (node) => setButton(node));
    const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
    const isFormControl = button ? form || !!button.closest("form") : true;
    const [checked, setChecked] = useControllableState({
      prop: checkedProp,
      defaultProp: defaultChecked ?? false,
      onChange: onCheckedChange,
      caller: SWITCH_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(SwitchProvider, { scope: __scopeSwitch, checked, disabled, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Primitive.button,
        {
          type: "button",
          role: "switch",
          "aria-checked": checked,
          "aria-required": required,
          "data-state": getState(checked),
          "data-disabled": disabled ? "" : void 0,
          disabled,
          value,
          ...switchProps,
          ref: composedRefs,
          onClick: composeEventHandlers(props.onClick, (event) => {
            setChecked((prevChecked) => !prevChecked);
            if (isFormControl) {
              hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
              if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
            }
          })
        }
      ),
      isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
        SwitchBubbleInput,
        {
          control: button,
          bubbles: !hasConsumerStoppedPropagationRef.current,
          name,
          value,
          checked,
          required,
          disabled,
          form,
          style: { transform: "translateX(-100%)" }
        }
      )
    ] });
  }
);
Switch$1.displayName = SWITCH_NAME;
var THUMB_NAME = "SwitchThumb";
var SwitchThumb = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeSwitch, ...thumbProps } = props;
    const context = useSwitchContext(THUMB_NAME, __scopeSwitch);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.span,
      {
        "data-state": getState(context.checked),
        "data-disabled": context.disabled ? "" : void 0,
        ...thumbProps,
        ref: forwardedRef
      }
    );
  }
);
SwitchThumb.displayName = THUMB_NAME;
var BUBBLE_INPUT_NAME = "SwitchBubbleInput";
var SwitchBubbleInput = reactExports.forwardRef(
  ({
    __scopeSwitch,
    control,
    checked,
    bubbles = true,
    ...props
  }, forwardedRef) => {
    const ref = reactExports.useRef(null);
    const composedRefs = useComposedRefs(ref, forwardedRef);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = ref.current;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        setChecked.call(input, checked);
        input.dispatchEvent(event);
      }
    }, [prevChecked, checked, bubbles]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "checkbox",
        "aria-hidden": true,
        defaultChecked: checked,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0
        }
      }
    );
  }
);
SwitchBubbleInput.displayName = BUBBLE_INPUT_NAME;
function getState(checked) {
  return checked ? "checked" : "unchecked";
}
var Root = Switch$1;
var Thumb = SwitchThumb;
function Switch({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "switch",
      className: cn(
        "peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Thumb,
        {
          "data-slot": "switch-thumb",
          className: cn(
            "bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0"
          )
        }
      )
    }
  );
}
const GOLD = COLORS.gold;
const goldInput = "bg-[oklch(0.09_0.002_60)] border-[oklch(0.675_0.115_62_/_0.2)] text-foreground placeholder:text-muted-foreground focus:border-[oklch(0.675_0.115_62_/_0.65)] focus:ring-1 focus:ring-[oklch(0.675_0.115_62_/_0.25)] transition-colors duration-200";
function FieldLabel({
  htmlFor,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Label,
    {
      htmlFor,
      className: "text-[10px] font-display font-semibold uppercase tracking-[0.18em]",
      style: { color: GOLD },
      children
    }
  );
}
function SectionCard({
  icon: Icon,
  title,
  children,
  onSave,
  isSaving,
  saved
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl overflow-hidden",
      style: {
        background: "oklch(0.10 0.002 60)",
        border: "1px solid oklch(0.675 0.115 62 / 0.18)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "px-5 py-3 flex items-center justify-between",
            style: {
              borderBottom: "1px solid oklch(0.675 0.115 62 / 0.12)",
              background: "oklch(0.675 0.115 62 / 0.04)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5 text-gold" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-[10px] uppercase tracking-[0.18em] text-gold", children: title })
              ] }),
              saved && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "flex items-center gap-1 text-[10px] font-display uppercase tracking-wide",
                  style: { color: "oklch(0.62 0.18 145)" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3 h-3" }),
                    "Saved"
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-5 space-y-4", children }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "px-5 py-3 flex justify-end",
            style: { borderTop: "1px solid oklch(0.675 0.115 62 / 0.08)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: onSave,
                disabled: isSaving,
                className: "btn-gold flex items-center gap-2 text-xs",
                style: isSaving ? { opacity: 0.6, cursor: "not-allowed" } : {
                  background: "oklch(0.675 0.115 62 / 0.08)",
                  boxShadow: "0 0 16px oklch(0.675 0.115 62 / 0.12)"
                },
                "data-ocid": `${title.toLowerCase().replace(/\s+/g, "-")}.save_button`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-3 h-3" }),
                  isSaving ? "Saving..." : "Save Changes"
                ]
              }
            )
          }
        )
      ]
    }
  );
}
function EditorSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", "data-ocid": "editor-loading_state", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl p-5 space-y-4",
      style: {
        background: "oklch(0.10 0.002 60)",
        border: "1px solid oklch(0.675 0.115 62 / 0.12)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-32 bg-muted/60" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-full bg-muted/60" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full bg-muted/60" })
      ]
    },
    i
  )) });
}
function AccessDenied() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center gap-5 py-24 rounded-xl",
      style: {
        border: "1px dashed oklch(0.58 0.22 22 / 0.3)",
        background: "oklch(0.10 0.002 60 / 0.5)"
      },
      "data-ocid": "editor-access-denied",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-16 h-16 rounded-2xl flex items-center justify-center",
            style: {
              background: "oklch(0.58 0.22 22 / 0.08)",
              border: "1px solid oklch(0.58 0.22 22 / 0.2)"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-8 h-8 text-destructive" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground uppercase tracking-wide text-sm", children: "Access Denied" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-sm max-w-xs", children: "You need administrator privileges to access the Content Editor." })
        ] })
      ]
    }
  );
}
function ContentEditorPage() {
  const { data: isAdmin, isLoading: isAdminLoading } = useIsAdmin();
  const { data: siteContent, isLoading: isContentLoading } = useSiteContent();
  const updateMutation = useUpdateSiteContent();
  const [hero, setHero] = reactExports.useState({ headline: "", subtext: "" });
  const [founder, setFounder] = reactExports.useState({
    title: "",
    date: "",
    body: "",
    marketCommentary: "",
    projectNote: "",
    hasVideo: false
  });
  const [about, setAbout] = reactExports.useState({ title: "", subtext: "" });
  const [savedSections, setSavedSections] = reactExports.useState(
    {}
  );
  reactExports.useEffect(() => {
    if (!siteContent) return;
    setHero({
      headline: siteContent.heroHeadline,
      subtext: siteContent.heroSubtext
    });
    setFounder({
      title: siteContent.founderTitle,
      date: siteContent.founderDate,
      body: siteContent.founderBody,
      marketCommentary: siteContent.founderMarketCommentary,
      projectNote: siteContent.founderProjectNote,
      hasVideo: siteContent.founderHasVideo
    });
    setAbout({
      title: siteContent.aboutTitle,
      subtext: siteContent.aboutSubtext
    });
  }, [siteContent]);
  async function save(section, partial) {
    if (!siteContent) return;
    const updated = {
      heroHeadline: hero.headline,
      heroSubtext: hero.subtext,
      founderTitle: founder.title,
      founderDate: founder.date,
      founderBody: founder.body,
      founderMarketCommentary: founder.marketCommentary,
      founderProjectNote: founder.projectNote,
      founderHasVideo: founder.hasVideo,
      aboutTitle: about.title,
      aboutSubtext: about.subtext,
      ...partial
    };
    try {
      await updateMutation.mutateAsync(updated);
      ue.success("Content saved successfully");
      setSavedSections((prev) => ({ ...prev, [section]: true }));
      setTimeout(
        () => setSavedSections((prev) => ({ ...prev, [section]: false })),
        3e3
      );
    } catch {
      ue.error("Failed to save content. Please try again.");
    }
  }
  const isLoading = isAdminLoading || isContentLoading;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "content-editor-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionHeader,
      {
        title: "Content Editor",
        subtitle: "Update site text and content without writing code",
        actions: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "badge-gold flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "w-3 h-3" }),
          "Admin CMS"
        ] })
      }
    ),
    !isAdminLoading && !isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(AccessDenied, {}),
    isLoading && isAdmin !== false && /* @__PURE__ */ jsxRuntimeExports.jsx(EditorSkeleton, {}),
    !isLoading && isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "content-editor-sections", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        SectionCard,
        {
          icon: FileText,
          title: "Hero Content",
          onSave: () => save("hero", {
            heroHeadline: hero.headline,
            heroSubtext: hero.subtext
          }),
          isSaving: updateMutation.isPending,
          saved: savedSections.hero,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FieldLabel, { htmlFor: "hero-headline", children: "Hero Headline" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "hero-headline",
                  value: hero.headline,
                  onChange: (e) => setHero((p) => ({ ...p, headline: e.target.value })),
                  placeholder: "Victorium Capital Investment Operating System",
                  className: goldInput,
                  "data-ocid": "hero.headline.input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-body text-muted-foreground", children: "The main headline shown in the hero section of the investor portal." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FieldLabel, { htmlFor: "hero-subtext", children: "Hero Subtext" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "hero-subtext",
                  value: hero.subtext,
                  onChange: (e) => setHero((p) => ({ ...p, subtext: e.target.value })),
                  placeholder: "Institutional-grade portfolio intelligence...",
                  rows: 2,
                  className: `${goldInput} resize-none`,
                  "data-ocid": "hero.subtext.textarea"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-body text-muted-foreground", children: "Supporting tagline displayed beneath the headline." })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        SectionCard,
        {
          icon: MessageSquare,
          title: "Founder Update",
          onSave: () => save("founder", {
            founderTitle: founder.title,
            founderDate: founder.date,
            founderBody: founder.body,
            founderMarketCommentary: founder.marketCommentary,
            founderProjectNote: founder.projectNote,
            founderHasVideo: founder.hasVideo
          }),
          isSaving: updateMutation.isPending,
          saved: savedSections.founder,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldLabel, { htmlFor: "founder-title", children: "Section Title" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "founder-title",
                    value: founder.title,
                    onChange: (e) => setFounder((p) => ({ ...p, title: e.target.value })),
                    placeholder: "Founder Update",
                    className: goldInput,
                    "data-ocid": "founder.title.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldLabel, { htmlFor: "founder-date", children: "Date" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "founder-date",
                    type: "date",
                    value: founder.date,
                    onChange: (e) => setFounder((p) => ({ ...p, date: e.target.value })),
                    className: goldInput,
                    "data-ocid": "founder.date.input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FieldLabel, { htmlFor: "founder-body", children: "Main Message" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "founder-body",
                  value: founder.body,
                  onChange: (e) => setFounder((p) => ({ ...p, body: e.target.value })),
                  placeholder: "Write your main founder message here...",
                  rows: 4,
                  className: `${goldInput} resize-y`,
                  "data-ocid": "founder.body.textarea"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-body text-muted-foreground", children: "Primary message from the founder displayed in the Founder Update section." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FieldLabel, { htmlFor: "market-commentary", children: "Market Commentary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "market-commentary",
                  value: founder.marketCommentary,
                  onChange: (e) => setFounder((p) => ({
                    ...p,
                    marketCommentary: e.target.value
                  })),
                  placeholder: "Share your market observations and outlook...",
                  rows: 3,
                  className: `${goldInput} resize-y`,
                  "data-ocid": "founder.market-commentary.textarea"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FieldLabel, { htmlFor: "project-note", children: "Project Note" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "project-note",
                  value: founder.projectNote,
                  onChange: (e) => setFounder((p) => ({ ...p, projectNote: e.target.value })),
                  placeholder: "Specific notes about current projects...",
                  rows: 2,
                  className: `${goldInput} resize-y`,
                  "data-ocid": "founder.project-note.textarea"
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        SectionCard,
        {
          icon: FileText,
          title: "About Section",
          onSave: () => save("about", {
            aboutTitle: about.title,
            aboutSubtext: about.subtext
          }),
          isSaving: updateMutation.isPending,
          saved: savedSections.about,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FieldLabel, { htmlFor: "about-title", children: "About Title" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "about-title",
                  value: about.title,
                  onChange: (e) => setAbout((p) => ({ ...p, title: e.target.value })),
                  placeholder: "About Victorium Capital",
                  className: goldInput,
                  "data-ocid": "about.title.input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FieldLabel, { htmlFor: "about-subtext", children: "About Description" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "about-subtext",
                  value: about.subtext,
                  onChange: (e) => setAbout((p) => ({ ...p, subtext: e.target.value })),
                  placeholder: "A private investment group focused on...",
                  rows: 3,
                  className: `${goldInput} resize-none`,
                  "data-ocid": "about.subtext.textarea"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-body text-muted-foreground", children: "Short company description shown in the About section." })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        SectionCard,
        {
          icon: Video,
          title: "Video Update",
          onSave: () => save("video", {
            founderHasVideo: founder.hasVideo
          }),
          isSaving: updateMutation.isPending,
          saved: savedSections.video,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex-1 rounded-lg p-4 space-y-1",
                  style: {
                    background: "oklch(0.675 0.115 62 / 0.04)",
                    border: "1px solid oklch(0.675 0.115 62 / 0.12)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm", children: "Video Placeholder Visibility" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-xs leading-relaxed", children: "When enabled, a video placeholder block is shown in the Founder Update section of the investor portal. Turn this off to hide it until a video is ready." })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2 pt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Switch,
                  {
                    id: "founder-has-video",
                    checked: founder.hasVideo,
                    onCheckedChange: (checked) => setFounder((p) => ({ ...p, hasVideo: checked })),
                    style: founder.hasVideo ? { backgroundColor: GOLD } : {},
                    "data-ocid": "founder.has-video.switch"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-[9px] font-display font-semibold uppercase tracking-widest",
                    style: { color: founder.hasVideo ? GOLD : "oklch(0.45 0 0)" },
                    children: founder.hasVideo ? "Shown" : "Hidden"
                  }
                )
              ] })
            ] }),
            founder.hasVideo && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "rounded-lg flex flex-col items-center justify-center gap-3 py-8",
                style: {
                  background: "oklch(0.08 0.001 60)",
                  border: "1px dashed oklch(0.675 0.115 62 / 0.2)"
                },
                "data-ocid": "video-preview-state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-8 h-8 text-gold opacity-50" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display font-semibold uppercase tracking-widest text-muted-foreground", children: "Video placeholder — visible to investors" })
                ]
              }
            ),
            !founder.hasVideo && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "rounded-lg flex flex-col items-center justify-center gap-3 py-8 opacity-40",
                style: {
                  background: "oklch(0.08 0.001 60)",
                  border: "1px dashed oklch(0.45 0 0 / 0.3)"
                },
                "data-ocid": "video-hidden-state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-8 h-8 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display font-semibold uppercase tracking-widest text-muted-foreground", children: "Video placeholder — hidden from investors" })
                ]
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-start gap-3 p-4 rounded-lg",
          style: {
            background: "oklch(0.675 0.115 62 / 0.04)",
            border: "1px solid oklch(0.675 0.115 62 / 0.14)"
          },
          "data-ocid": "editor-info-notice",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 text-gold shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-[10px] uppercase tracking-widest text-gold", children: "Content Storage" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs text-muted-foreground", children: "Changes are saved to the backend canister. If the backend doesn't support site content yet, changes will be stored locally in this session only." })
            ] })
          ]
        }
      )
    ] })
  ] });
}
export {
  ContentEditorPage
};
