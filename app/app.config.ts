const bg = 'bg-transparent ring-1 ring-white/10';

export default defineAppConfig({
  ui: {
    colors: {
      primary: 'red',
      secondary: 'black',
      neutral: 'neutral',
    },
    main: {
      base: 'bg-stone-950/90',
    },
    button: {
      slots: {
        base: 'motion-reduce:transition-none',
      },
      compoundVariants: [
        { color: 'neutral', variant: ['subtle', 'outline', 'ghost'], class: 'hover:not-disabled:not-aria-disabled:bg-white/15 hover:not-disabled:not-aria-disabled:text-highlighted active:bg-white/20' },
        { color: 'primary', variant: 'solid', class: 'hover:not-disabled:not-aria-disabled:bg-primary-300 active:bg-primary-400' },
        { variant: 'link', class: 'hover:not-disabled:not-aria-disabled:underline underline-offset-4' },
      ],
    },
    navigationMenu: {
      compoundVariants: [
        { disabled: false, variant: 'pill', class: { link: 'hover:before:bg-white/15' } },
      ],
    },
    contentNavigation: {
      compoundVariants: [
        { disabled: false, variant: 'pill', class: { link: 'hover:before:bg-white/15' } },
      ],
    },
    accordion: {
      slots: {
        root: 'my-6 rounded-xl border border-default bg-elevated px-2 py-1 sm:px-3',
        trigger: 'min-h-11 rounded-md px-3 text-highlighted hover:bg-white/10 hover:text-primary data-[state=open]:text-primary sm:text-base',
        content: 'motion-reduce:animate-none',
        trailingIcon: 'text-primary motion-reduce:transition-none',
        body: 'grid grid-cols-1 gap-4 px-3 pt-1 pb-5 text-sm text-toned sm:text-base [&>p]:my-0 [&>p]:max-w-prose [&>p]:leading-relaxed [&>figure]:my-0 [&>ul]:my-0 [&>ol]:my-0',
      },
    },
    pageFeature: {
      variants: {
        to: {
          true: { root: '-mx-2 rounded-md p-2 hover:bg-white/10', title: 'underline decoration-primary/60 underline-offset-4' },
        },
      },
    },
    pageCTA: {
      variants: {
        variant: {
          outline: {
            root: bg,
          },
        },
      },
    },
    pageCard: {
      variants: {
        to: {
          true: { root: 'cursor-pointer hover:ring-2 hover:ring-primary' },
        },
        variant: {
          outline: {
            root: bg,
          },
        },
      },
    },
    pageAside: {
      slots: {
        topHeader: 'bg-transparent',
        topBody: 'bg-transparent',
        topFooter: 'bg-transparent',
      },
    },
    header: {
      slots: {
        overlay: 'bg-black/90',
      },
    },
    contentSearch: {
      slots: {
        modal: 'bg-black z-99', // Ensure the search modal appears above UI
      },
    },
    contentSearchButton: {
      slots: {
        base: 'bg-black/20 hover:bg-white/15 active:bg-white/20',
      },
    },
    prose: {
      codeIcon: {
        json: 'i-lucide-file-json',
      },
      img: {
        slots: {
          overlay: 'z-[200]',
          content: 'z-[201]',
        },
      },
    },
  },
});
