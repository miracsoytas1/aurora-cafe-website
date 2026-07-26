if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const revealItems = document.querySelectorAll<HTMLElement>('[data-reveal]');

  if (revealItems.length) {
    if (reducedMotion) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.18 }
      );

      revealItems.forEach((item) => observer.observe(item));
    }
  }

  const siteHeader = document.querySelector<HTMLElement>('[data-site-header]');

  if (siteHeader) {
    const setHeaderState = () => {
      siteHeader.dataset.scrolled = String(window.scrollY > 6);
    };

    setHeaderState();
    window.addEventListener('scroll', setHeaderState, { passive: true });
  }

  const menuButton = document.querySelector<HTMLButtonElement>('[data-menu-button]');
  const menuPanel = document.querySelector<HTMLElement>('[data-menu-panel]');
  const menuLinks = document.querySelectorAll<HTMLAnchorElement>('[data-menu-link]');
  const menuCloseButton = document.querySelector<HTMLButtonElement>('[data-menu-close]');

  if (menuButton && menuPanel) {
    const setMenuState = (open: boolean) => {
      menuButton.setAttribute('aria-expanded', String(open));
      menuPanel.setAttribute('aria-hidden', String(!open));
      menuPanel.dataset.open = String(open);
      menuPanel.style.maxHeight = open ? `${menuPanel.scrollHeight}px` : '0px';
      menuPanel.style.opacity = open ? '1' : '0';
      menuPanel.style.transform = open ? 'translateY(0)' : 'translateY(-0.5rem)';
      menuPanel.style.pointerEvents = open ? 'auto' : 'none';
      document.body.style.overflow = open ? 'hidden' : '';
      const openIcon = menuButton.querySelector<HTMLElement>('[data-menu-icon="open"]');
      const closeIcon = menuButton.querySelector<HTMLElement>('[data-menu-icon="close"]');

      if (openIcon && closeIcon) {
        openIcon.classList.toggle('hidden', open);
        closeIcon.classList.toggle('hidden', !open);
      }
    };

    setMenuState(false);

    menuButton.addEventListener('click', () => {
      setMenuState(menuButton.getAttribute('aria-expanded') !== 'true');
    });

    menuCloseButton?.addEventListener('click', () => {
      setMenuState(false);
    });

    menuLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuState(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setMenuState(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024) {
        setMenuState(false);
      }
    });
  }

  const galleryDialog = document.querySelector<HTMLDialogElement>('[data-gallery-dialog]');
  const galleryDialogImage = document.querySelector<HTMLImageElement>('[data-gallery-dialog-image]');
  const galleryDialogCaption = document.querySelector<HTMLElement>('[data-gallery-dialog-caption]');
  const galleryTriggers = document.querySelectorAll<HTMLButtonElement>('[data-gallery-trigger]');
  const galleryClose = document.querySelector<HTMLButtonElement>('[data-gallery-close]');

  if (galleryDialog && galleryDialogImage && galleryDialogCaption) {
    let lastTrigger: HTMLButtonElement | null = null;

    galleryTriggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const src = trigger.dataset.gallerySrc;
        const alt = trigger.dataset.galleryAlt ?? '';
        const caption = trigger.dataset.galleryCaption ?? '';

        if (src) {
          lastTrigger = trigger;
          galleryDialogImage.src = src;
          galleryDialogImage.alt = alt;
          galleryDialogCaption.textContent = caption;
          galleryDialog.showModal();
          document.body.style.overflow = 'hidden';
          galleryClose?.focus();
        }
      });
    });

    galleryClose?.addEventListener('click', () => {
      galleryDialog.close();
    });

    galleryDialog.addEventListener('click', (event) => {
      const target = event.target as HTMLElement;
      const dialogBox = galleryDialog.querySelector('.dialog-shell');

      if (target === galleryDialog || !dialogBox?.contains(target)) {
        galleryDialog.close();
      }
    });

    galleryDialog.addEventListener('close', () => {
      document.body.style.overflow = '';
      lastTrigger?.focus();
    });
  }

  const currentYear = document.querySelector<HTMLElement>('[data-year]');

  if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
  }

  const demoForms = document.querySelectorAll<HTMLFormElement>('[data-demo-form]');

  demoForms.forEach((form) => {
    const status = form.querySelector<HTMLElement>('[data-form-status]');
    const honeypot = form.querySelector<HTMLInputElement>('[data-honeypot]');
    const successMessage =
      form.dataset.successMessage || 'Thanks — your enquiry has been received and the team will reply soon.';

    form.addEventListener('submit', (event) => {
      if (honeypot?.value) {
        event.preventDefault();
        return;
      }

      if (!form.checkValidity()) {
        event.preventDefault();
        if (status) {
          status.textContent = 'Please check the highlighted fields and try again.';
        }
        form.reportValidity();
        return;
      }

      event.preventDefault();

      if (status) {
        status.textContent = successMessage;
      }

      form.reset();
    });
  });
}
