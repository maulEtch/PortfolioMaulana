document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileIcon = document.getElementById('mobile-menu-icon');

    if (mobileBtn && mobileMenu && mobileIcon) {
        mobileBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.contains('hidden');
            mobileMenu.classList.toggle('hidden', !isHidden);
            mobileIcon.classList.toggle('fa-bars', !isHidden);
            mobileIcon.classList.toggle('fa-xmark', isHidden);
        });

        document.querySelectorAll('.mobile-link').forEach((link) => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                mobileIcon.classList.add('fa-bars');
                mobileIcon.classList.remove('fa-xmark');
            });
        });
    }

    // Selected Works Rendering & Modal
    const works = typeof WORKS_DATA !== 'undefined' ? WORKS_DATA : [];
    const grid = document.getElementById('projects-grid');
    const filterPills = document.querySelectorAll('.filter-pill');
    const modal = document.getElementById('project-modal');
    const modalContent = document.getElementById('modal-content');
    const closeModal = document.getElementById('close-modal');

    function renderWorks(filter = 'all') {
        if (!grid) return;
        grid.innerHTML = '';

        const filtered = filter === 'all'
            ? works
            : works.filter((w) => w.category === filter);

        filtered.forEach((item) => {
            const card = document.createElement('article');
            const hasPhoto = Boolean(item.coverImage);

            card.className = 'group bg-beige/55 hover:bg-cream rounded-2xl border border-charcoal/10 card-subtle cursor-pointer overflow-hidden flex flex-col justify-between';

            card.innerHTML = `
                <div class="p-7 flex-1 flex flex-col justify-between gap-6">
                    <div class="space-y-3.5">
                        <div class="flex items-center justify-between">
                            <span class="px-3 py-1 rounded-full bg-olive-soft text-olive text-xs font-medium">
                                ${item.categoryName}
                            </span>
                            <span class="w-9 h-9 rounded-xl bg-cream border border-charcoal/10 text-olive flex items-center justify-center text-sm">
                                <i class="fa-solid ${item.icon}"></i>
                            </span>
                        </div>
                        <h3 class="font-heading font-bold text-xl text-charcoal">
                            ${item.title}
                        </h3>
                        <p class="text-slate text-sm leading-relaxed">
                            ${item.summary}
                        </p>
                    </div>
                    <div class="pt-3 border-t border-charcoal/10 flex items-center justify-between text-xs font-heading font-semibold text-olive">
                        <span>Lihat Ringkasan Proyek</span>
                        <i class="fa-solid fa-arrow-right"></i>
                    </div>
                </div>
            `;

            card.addEventListener('click', () => {
                if (!modal || !modalContent) return;

                let modalPhotoHtml = '';
                if (hasPhoto) {
                    const galleryList = item.gallery && item.gallery.length
                        ? item.gallery
                        : [{ src: item.coverImage, fallback: item.fallbackImage, caption: item.title }];
                    const firstPhoto = galleryList[0];

                    const thumbsHtml = galleryList.length > 1 ? `
                        <div class="flex items-center gap-2 overflow-x-auto pt-1">
                            ${galleryList.map((g, idx) => `
                                <button type="button"
                                        data-src="${g.src}"
                                        data-fallback="${g.fallback}"
                                        data-caption="${g.caption}"
                                        class="wedding-thumb shrink-0 w-20 h-14 rounded-xl overflow-hidden border-2 ${idx === 0 ? 'border-olive' : 'border-transparent opacity-70 hover:opacity-100'} transition-all cursor-pointer">
                                    <img src="${g.src}" onerror="this.onerror=null; this.src='${g.fallback}';" alt="Foto ${idx + 1}" class="w-full h-full object-cover">
                                </button>
                            `).join('')}
                        </div>
                    ` : '';

                    modalPhotoHtml = `
                        <div class="space-y-2">
                            <div class="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-beige border border-charcoal/10">
                                <img id="wedding-modal-img"
                                     src="${firstPhoto.src}"
                                     onerror="this.onerror=null; this.src='${firstPhoto.fallback}';"
                                     alt="${item.title}"
                                     class="w-full h-full object-cover transition-all duration-300">
                                <span id="wedding-modal-caption" class="absolute bottom-2.5 left-2.5 px-3 py-1 rounded-lg bg-charcoal/80 text-cream text-[11px] backdrop-blur-xs">
                                    ${firstPhoto.caption}
                                </span>
                            </div>
                            ${thumbsHtml}
                        </div>
                    `;
                }

                modalContent.innerHTML = `
                    <div class="pr-8 space-y-2">
                        <span class="inline-block px-3 py-1 rounded-full bg-olive-soft text-olive text-xs font-medium">
                            ${item.categoryName}
                        </span>
                        <h3 class="font-heading font-bold text-2xl text-charcoal">${item.title}</h3>
                    </div>
                    ${modalPhotoHtml}
                    <p class="text-slate text-sm leading-relaxed">${item.summary}</p>
                    <div class="p-4 rounded-2xl bg-beige/70 border border-charcoal/10 space-y-2.5">
                        <p class="font-heading font-semibold text-xs uppercase tracking-wider text-charcoal">Fitur Utama</p>
                        <ul class="space-y-2 text-sm text-charcoal">
                            ${item.features.map((f) => `
                                <li class="flex items-start gap-2.5">
                                    <i class="fa-solid fa-check text-olive text-xs mt-1"></i>
                                    <span>${f}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                    <div class="p-4 rounded-2xl bg-olive-soft/70 border border-olive/20 text-xs sm:text-sm text-charcoal">
                        <strong class="font-heading">Ringkasan Hasil:</strong> ${item.demoNote}
                    </div>
                    <div class="pt-2 flex justify-end">
                        <a href="#kontak" id="modal-cta" class="px-5 py-2.5 rounded-xl bg-olive text-cream font-heading font-semibold text-xs sm:text-sm hover:bg-olive-hover transition-colors">
                            Tanyakan Proyek Serupa
                        </a>
                    </div>
                `;

                if (hasPhoto) {
                    const mainImg = document.getElementById('wedding-modal-img');
                    const mainCaption = document.getElementById('wedding-modal-caption');
                    document.querySelectorAll('.wedding-thumb').forEach((btn) => {
                        btn.addEventListener('click', () => {
                            if (!mainImg || !mainCaption) return;
                            mainImg.onerror = function onImgError() {
                                this.onerror = null;
                                this.src = btn.dataset.fallback;
                            };
                            mainImg.src = btn.dataset.src;
                            mainCaption.textContent = btn.dataset.caption;

                            document.querySelectorAll('.wedding-thumb').forEach((t) => {
                                t.classList.remove('border-olive');
                                t.classList.add('border-transparent', 'opacity-70');
                            });
                            btn.classList.add('border-olive');
                            btn.classList.remove('border-transparent', 'opacity-70');
                        });
                    });
                }

                modal.classList.remove('hidden');
                modal.classList.add('flex');

                const modalCta = document.getElementById('modal-cta');
                if (modalCta) {
                    modalCta.addEventListener('click', () => {
                        modal.classList.add('hidden');
                        modal.classList.remove('flex');
                    });
                }
            });

            grid.appendChild(card);
        });
    }

    renderWorks('all');

    filterPills.forEach((pill) => {
        pill.addEventListener('click', () => {
            filterPills.forEach((p) => {
                p.classList.remove('active', 'bg-olive', 'text-cream');
                p.classList.add('bg-beige', 'text-charcoal');
            });
            pill.classList.add('active', 'bg-olive', 'text-cream');
            pill.classList.remove('bg-beige', 'text-charcoal');
            renderWorks(pill.dataset.filter);
        });
    });

    if (closeModal && modal) {
        closeModal.addEventListener('click', () => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }
        });
    }

    // Contact Form In-Page Confirmation
    const contactForm = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');
    const formSuccessText = document.getElementById('form-success-text');

    if (contactForm && formSuccess && formSuccessText) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const senderName = document.getElementById('name').value.trim();
            formSuccessText.textContent = `Halo ${senderName}, pesan Anda sudah diterima. Maulana Hairulloh akan segera menghubungi Anda.`;
            formSuccess.classList.remove('hidden');
            contactForm.reset();

            setTimeout(() => {
                formSuccess.classList.add('hidden');
            }, 6000);
        });
    }
});