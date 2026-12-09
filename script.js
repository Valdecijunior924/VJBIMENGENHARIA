document.addEventListener('DOMContentLoaded', () => {

    /* 1. CURSOR CUSTOMIZADO FLUIDO (RAF + TRANSFORM3D) */
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    const body = document.body;

    if (window.innerWidth > 992 && cursorDot && cursorOutline) {
        let mouseX = -100;
        let mouseY = -100;
        let outlineX = -100;
        let outlineY = -100;
        let cursorStarted = false;

        const animateCursor = () => {
            if (cursorStarted) {
                outlineX += (mouseX - outlineX) * 0.2;
                outlineY += (mouseY - outlineY) * 0.2;
                cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
                cursorOutline.style.transform = `translate3d(${outlineX}px, ${outlineY}px, 0) translate(-50%, -50%)`;
            }
            requestAnimationFrame(animateCursor);
        };
        requestAnimationFrame(animateCursor);

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            if (!cursorStarted) {
                outlineX = mouseX;
                outlineY = mouseY;
                cursorStarted = true;
            }

            const target = e.target;
            if (target && (target.closest('.dark-area') || target.closest('.hero-with-bg') || target.closest('.modal-gallery-side') || target.closest('.modal-ifc-window'))) {
                body.classList.add('cursor-white');
            } else {
                body.classList.remove('cursor-white');
            }
        }, { passive: true });

        ['modalIfcFrame', 'modalPdfFrame', 'ifcFullscreenFrame', 'pdfFullscreenFrame'].forEach(frameId => {
            const frame = document.getElementById(frameId);
            if (!frame) return;
            frame.addEventListener('mouseenter', () => body.classList.add('cursor-hidden'));
            frame.addEventListener('mouseleave', () => body.classList.remove('cursor-hidden'));
        });

        const updateHoverElements = () => {
            const hoverElements = document.querySelectorAll('a, button, .service-card, .project-card-featured, .featured-card-actions button, .contact-method-item, input, textarea, label, .tab-btn, .close-modal, .close-modal-btn, .modal-nav-btn, .modal-quick-nav-btn, .stage-tab-btn, .stage-expand-btn, .discipline-tab-btn, .btn-empty-action, .pdf-bar-btn');
            hoverElements.forEach(el => {
                if (el.dataset.cursorBound) return;
                el.dataset.cursorBound = '1';
                el.addEventListener('mouseenter', () => cursorOutline.classList.add('hover-active'));
                el.addEventListener('mouseleave', () => cursorOutline.classList.remove('hover-active'));
            });
        };
        updateHoverElements();
        window.refreshCursor = updateHoverElements;
    }

    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    /* 2. ROLAGEM SUAVE NATIVA PARA LINKS INTERNOS */
    const navLinksList = document.querySelectorAll('.nav-links a, .logo, .hero-btns a[href^="#"]');
    navLinksList.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    e.preventDefault();
                    const navbarEl = document.querySelector('.navbar');
                    const headerHeight = navbarEl ? navbarEl.offsetHeight : 80;
                    const targetPosition = Math.max(0, targetElement.offsetTop - (headerHeight - 4));
                    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
                    if (typeof window.closeMobileMenu === 'function') {
                        window.closeMobileMenu();
                    }
                }
            }
        });
    });

    /* 3. ABAS DE ÁREAS DE ATUAÇÃO */
    window.openTab = function(evt, tabName) {
        const tabcontent = document.getElementsByClassName("tab-content");
        for (let i = 0; i < tabcontent.length; i++) {
            tabcontent[i].classList.remove("active");
        }

        const tablinks = document.getElementsByClassName("tab-btn");
        for (let i = 0; i < tablinks.length; i++) {
            tablinks[i].classList.remove("active");
        }

        const selectedTab = document.getElementById(tabName);
        if (selectedTab) {
            selectedTab.classList.add("active");
            selectedTab.querySelectorAll('.reveal').forEach(el => el.classList.add('active'));
        }
        if (evt?.currentTarget) {
            evt.currentTarget.classList.add("active");
        }
        if (typeof lucide !== 'undefined') lucide.createIcons();
    };

    /* 4. DADOS DO PORTFÓLIO (SOMENTE CASA FINANCIADA - 53,02 m²) */
    const projectData = {
        casaFinanciada53: {
            id: 'casaFinanciada53',
            title: "Casa Financiada — 53,02 m²",
            category: "Residencial BIM",
            images: [],
            defaultDiscipline: "arq",
            disciplines: [
                {
                    key: "arq",
                    label: "Arquitetura",
                    icon: "pencil-ruler",
                    ready: true,
                    ifcUrl: "ifc/casa-financiada-53m2/arq.ifc",
                    pdfUrl: "pdf/casa-financiada-53m2/arq-pranchas.pdf",
                    pdfLabel: "Pranchas 01/02 e 02/02 — Arquitetura (53,02 m²)",
                    tags: ["Arquitetura", "Revit", "IFC", "53,02 m²", "2 Quartos"],
                    specs: {
                        software: "Autodesk Revit 2025",
                        location: "53,02 m² (lote 233,73 m²)",
                        discipline: "Arquitetura",
                        status: "Modelo IFC + Pranchas PDF"
                    },
                    description: "Casa térrea de 53,02 m² em terreno de 233,73 m² (ocupação de 22,68% e área permeável de 67,91%). Planta com 2 quartos, sala de estar e jantar, cozinha, banheiro, hall, área de serviço e varanda sob telhado cerâmico de telha romana (27%).",
                    highlights: [
                        "Ambientes: Quarto 01 (10,26 m²), Quarto 02 (7,83 m²), Sala (10,22 m²), Cozinha (7,98 m²), Banheiro (2,15 m²), Área de Serviços (2,85 m²) e Varanda (3,67 m²).",
                        "Folha 01/02: Locação e situação, planta baixa, cobertura (70,62 m²), vista 3D, quadro de áreas, esquadrias e detalhes de calçada e rampa.",
                        "Folha 02/02: Fachadas frontal, posterior, esquerda e direita, mais 4 cortes (A, B, C e D)."
                    ]
                },
                {
                    key: "est",
                    label: "Estrutural",
                    icon: "brick-wall",
                    ready: false,
                    ifcUrl: "",
                    pdfUrl: "",
                    tags: ["Estrutural", "Concreto Armado", "BIM"],
                    specs: {
                        software: "Revit / Eberick",
                        location: "53,02 m² (lote 233,73 m²)",
                        discipline: "Estrutural",
                        status: "Arquivos em preparação"
                    },
                    description: "Estrutura da residência com fundações, vigas baldrame, pilares, cintas de amarração e apoio da cobertura alinhados aos vãos da arquitetura.",
                    highlights: [
                        "Fundações e baldrames compatibilizados com o traçado hidráulico e sanitário.",
                        "Pilares, vergas e cintas definidos para reduzir quebras na alvenaria.",
                        "Modelo IFC e pranchas executivas serão publicados aqui em breve."
                    ]
                },
                {
                    key: "ele",
                    label: "Elétrico",
                    icon: "zap",
                    ready: false,
                    ifcUrl: "",
                    pdfUrl: "",
                    tags: ["Elétrico", "NBR 5410", "Revit MEP"],
                    specs: {
                        software: "Autodesk Revit MEP",
                        location: "53,02 m² (lote 233,73 m²)",
                        discipline: "Instalações Elétricas",
                        status: "Arquivos em preparação"
                    },
                    description: "Instalações elétricas residenciais pela NBR 5410 com quadro de distribuição, divisão de circuitos de iluminação e tomadas, eletrodutos e aterramento.",
                    highlights: [
                        "Pontos de tomadas e interruptores compatibilizados com portas, janelas e layout.",
                        "Separação de circuitos de uso geral, cozinha, área de serviço e chuveiro.",
                        "Modelo IFC e pranchas executivas serão publicados aqui em breve."
                    ]
                },
                {
                    key: "hsa",
                    label: "Hidrossanitário",
                    icon: "droplets",
                    ready: false,
                    ifcUrl: "",
                    pdfUrl: "",
                    tags: ["Hidrossanitário", "Água Fria", "Esgoto"],
                    specs: {
                        software: "Autodesk Revit MEP",
                        location: "53,02 m² (lote 233,73 m²)",
                        discipline: "Hidrossanitário",
                        status: "Arquivos em preparação"
                    },
                    description: "Rede de água fria a partir do reservatório superior, ramais de esgoto sanitário, ventilação, caixas de passagem e drenagem de águas pluviais.",
                    highlights: [
                        "Traçado das áreas molhadas (banheiro, cozinha e área de serviço) sem conflito com a estrutura.",
                        "Detalhamento de caixas de gordura, inspeção e destino final de esgoto.",
                        "Modelo IFC e pranchas executivas serão publicados aqui em breve."
                    ]
                }
            ]
        }
    };

    const projectOrder = ['casaFinanciada53'];

    /* 5. MODAL DE PROJETO (4 DISCIPLINAS + IFC E PDF IN-PAGE) */
    let currentProjectId = 'casaFinanciada53';
    let currentDisciplineKey = 'arq';
    let currentProjectImages = [];
    let currentImageIndex = 0;
    let currentModalViewMode = '3d';
    let loadedModalIfcSrc = '';
    let loadedModalPdfSrc = '';
    let forceIfcUploadView = false;
    let loadedFullscreenIfc = false;
    let reopenProjectModalOnIfcClose = false;
    let reopenProjectModalOnPdfClose = false;

    function buildIfcViewerUrl(ifcUrl, title, compact = false, embed = true, showcase = true) {
        const search = new URLSearchParams();
        if (embed) search.set('embed', '1');
        if (compact) search.set('compact', '1');
        if (showcase) search.set('showcase', '1');
        if (ifcUrl && ifcUrl !== '#') search.set('url', ifcUrl);
        if (title) search.set('nome', title);
        const query = search.toString();
        return query ? `visualizador-ifc.html?${query}` : 'visualizador-ifc.html';
    }

    function buildPdfViewerUrl(pdfUrl, title) {
        const search = new URLSearchParams();
        search.set('embed', '1');
        if (pdfUrl && pdfUrl !== '#') search.set('url', pdfUrl);
        if (title) search.set('nome', title);
        return `visualizador-pdf.html?${search.toString()}`;
    }

    function getActiveContext() {
        const project = projectData[currentProjectId];
        if (!project) return null;

        let activeDisc = null;
        if (Array.isArray(project.disciplines) && project.disciplines.length) {
            activeDisc = project.disciplines.find(d => d.key === currentDisciplineKey) || project.disciplines[0];
        }

        const images = activeDisc && Array.isArray(activeDisc.images)
            ? activeDisc.images
            : (project.images || []);

        return {
            project,
            discipline: activeDisc,
            title: project.title,
            displayTitle: activeDisc ? `${project.title} — ${activeDisc.label}` : project.title,
            category: project.category,
            ifcUrl: activeDisc ? (activeDisc.ifcUrl || '') : (project.ifcUrl || ''),
            pdfUrl: activeDisc ? (activeDisc.pdfUrl || '') : (project.pdfUrl || ''),
            pdfLabel: activeDisc?.pdfLabel || project.pdfLabel || `Pranchas Técnicas — ${activeDisc ? activeDisc.label : project.title}`,
            tags: activeDisc?.tags || project.tags || [],
            specs: activeDisc?.specs || project.specs || {},
            description: activeDisc?.description || project.description || '',
            highlights: activeDisc?.highlights || project.highlights || [],
            images
        };
    }

    function renderDisciplineTabs(project) {
        const bar = document.getElementById('modalDisciplineBar');
        if (!bar) return;

        if (!Array.isArray(project?.disciplines) || !project.disciplines.length) {
            bar.style.display = 'none';
            bar.innerHTML = '';
            return;
        }

        bar.style.display = 'flex';
        bar.innerHTML = '';

        project.disciplines.forEach(disc => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `discipline-tab-btn${disc.key === currentDisciplineKey ? ' active' : ''}`;
            btn.setAttribute('role', 'tab');
            btn.setAttribute('aria-selected', String(disc.key === currentDisciplineKey));
            btn.onclick = () => selectProjectDiscipline(disc.key);

            const hasFiles = Boolean((disc.ifcUrl && disc.ifcUrl !== '#') || (disc.pdfUrl && disc.pdfUrl !== '#'));
            const badgeHtml = hasFiles
                ? `<span class="disc-badge-ready">IFC + PDF</span>`
                : `<span class="disc-badge-soon">Em breve</span>`;

            btn.innerHTML = `<i data-lucide="${disc.icon || 'layers'}"></i><span>${disc.label}</span>${badgeHtml}`;
            bar.appendChild(btn);
        });
    }

    function applyContextDetailsToModal(ctx) {
        if (!ctx) return;

        const titleEl = document.getElementById('modalTitle');
        if (titleEl) titleEl.textContent = ctx.title;

        const catBadge = document.getElementById('modalCategoryBadge');
        if (catBadge) catBadge.textContent = ctx.category;

        const hasMultipleProjects = projectOrder.length > 1;
        const counterEl = document.getElementById('modalProjectCounter');
        const prevProjBtn = document.getElementById('modalNavPrev');
        const nextProjBtn = document.getElementById('modalNavNext');

        if (counterEl) {
            counterEl.style.display = hasMultipleProjects ? 'inline' : 'none';
            const currentIdx = projectOrder.indexOf(ctx.project.id) + 1;
            counterEl.textContent = `Projeto ${currentIdx} de ${projectOrder.length}`;
        }
        if (prevProjBtn) prevProjBtn.style.display = hasMultipleProjects ? 'inline-flex' : 'none';
        if (nextProjBtn) nextProjBtn.style.display = hasMultipleProjects ? 'inline-flex' : 'none';

        const descEl = document.getElementById('modalDescription');
        if (descEl) descEl.textContent = ctx.description;

        const hasPdf = Boolean(ctx.pdfUrl && ctx.pdfUrl !== '#');
        const pdfBtn = document.getElementById('modalPdfLink');
        if (pdfBtn) {
            pdfBtn.classList.toggle('is-disabled', !hasPdf);
            const pdfSpan = pdfBtn.querySelector('span');
            if (pdfSpan) pdfSpan.textContent = hasPdf ? 'Pranchas (PDF)' : 'PDF em breve';
        }

        const hasIfc = Boolean(ctx.ifcUrl && ctx.ifcUrl !== '#');
        const dot3d = document.getElementById('stage3dDot');
        if (dot3d) dot3d.classList.toggle('visible', hasIfc);

        const dotPdf = document.getElementById('stagePdfDot');
        if (dotPdf) dotPdf.classList.toggle('visible', hasPdf);

        const tabPhotos = document.getElementById('stageTabPhotos');
        if (tabPhotos) tabPhotos.style.display = ctx.images.length ? 'inline-flex' : 'none';

        const waLink = document.getElementById('modalWhatsappLink');
        if (waLink) {
            const waText = encodeURIComponent(`Olá Valdeci! Vi o projeto "${ctx.displayTitle}" no seu portfólio e gostaria de conversar sobre um projeto.`);
            waLink.href = `https://wa.me/5586995921453?text=${waText}`;
        }

        const specs = ctx.specs || {};
        const softwareEl = document.getElementById('modalSpecSoftware');
        if (softwareEl) softwareEl.textContent = specs.software || '—';

        const locEl = document.getElementById('modalSpecLocation');
        if (locEl) locEl.textContent = specs.location || '—';

        const discEl = document.getElementById('modalSpecDiscipline');
        if (discEl) discEl.textContent = specs.discipline || '—';

        const statusEl = document.getElementById('modalSpecStatus');
        if (statusEl) statusEl.textContent = specs.status || '—';

        const tagsContainer = document.getElementById('modalTags');
        if (tagsContainer) {
            tagsContainer.innerHTML = '';
            ctx.tags.forEach(tag => {
                const tagSpan = document.createElement('span');
                tagSpan.className = 'modal-tag';
                tagSpan.textContent = tag;
                tagsContainer.appendChild(tagSpan);
            });
        }

        const hlList = document.getElementById('modalHighlightsList');
        if (hlList) {
            hlList.innerHTML = '';
            ctx.highlights.forEach(hl => {
                const li = document.createElement('li');
                li.textContent = hl;
                hlList.appendChild(li);
            });
        }

        currentProjectImages = ctx.images;
        currentImageIndex = 0;
        if (ctx.images.length) {
            updateModalImage();
            renderThumbnails();
        }

        const scrollBox = document.querySelector('.modal-info-scroll');
        if (scrollBox) scrollBox.scrollTop = 0;
    }

    function syncBodyScrollLock() {
        const projectModal = document.getElementById('projectModal');
        const ifcModal = document.getElementById('ifcViewerModal');
        const pdfModal = document.getElementById('pdfViewerModal');
        const anyModalOpen = (projectModal && projectModal.style.display === 'flex') ||
            (ifcModal && ifcModal.style.display === 'flex') ||
            (pdfModal && pdfModal.style.display === 'flex');

        if (anyModalOpen) {
            document.body.style.overflow = 'hidden';
            document.body.classList.add('modal-open');
        } else {
            document.body.style.overflow = 'auto';
            document.body.classList.remove('modal-open');
            document.body.classList.remove('cursor-hidden');
        }
    }

    window.setModalViewMode = function(mode) {
        const ctx = getActiveContext();
        if (!ctx) return;

        let targetMode = mode;
        if (targetMode === 'photos' && !ctx.images.length) {
            targetMode = ctx.pdfUrl && ctx.pdfUrl !== '#' && !ctx.ifcUrl ? 'pdf' : '3d';
        }
        currentModalViewMode = (targetMode === '3d' || targetMode === 'pdf') ? targetMode : 'photos';

        const tabPhotos = document.getElementById('stageTabPhotos');
        const tab3d = document.getElementById('stageTab3d');
        const tabPdf = document.getElementById('stageTabPdf');
        const photosPane = document.getElementById('modalPhotosPane');
        const ifcPane = document.getElementById('modalIfcPane');
        const pdfPane = document.getElementById('modalPdfPane');
        const gallerySide = document.querySelector('.modal-gallery-side');
        const expandBtn = document.getElementById('btnExpandProject3d');

        const is3d = currentModalViewMode === '3d';
        const isPdf = currentModalViewMode === 'pdf';
        const isPhotos = currentModalViewMode === 'photos';

        if (tabPhotos) {
            tabPhotos.classList.toggle('active', isPhotos);
            tabPhotos.setAttribute('aria-selected', String(isPhotos));
        }
        if (tab3d) {
            tab3d.classList.toggle('active', is3d);
            tab3d.setAttribute('aria-selected', String(is3d));
        }
        if (tabPdf) {
            tabPdf.classList.toggle('active', isPdf);
            tabPdf.setAttribute('aria-selected', String(isPdf));
        }

        if (photosPane) photosPane.classList.toggle('active', isPhotos);
        if (ifcPane) ifcPane.classList.toggle('active', is3d);
        if (pdfPane) pdfPane.classList.toggle('active', isPdf);

        if (gallerySide) {
            gallerySide.classList.toggle('mode-3d', is3d);
            gallerySide.classList.toggle('mode-pdf', isPdf);
        }

        if (expandBtn) {
            const hasPdf = Boolean(ctx.pdfUrl && ctx.pdfUrl !== '#');
            const hasIfc = Boolean(ctx.ifcUrl && ctx.ifcUrl !== '#');
            if (isPdf) {
                expandBtn.style.display = hasPdf ? 'inline-flex' : 'none';
                expandBtn.title = 'Abrir pranchas PDF em tela cheia';
            } else {
                expandBtn.style.display = (hasIfc || forceIfcUploadView) ? 'inline-flex' : 'none';
                expandBtn.title = 'Abrir visualizador 3D em tela cheia';
            }
        }

        if (is3d) {
            const ifcFrame = document.getElementById('modalIfcFrame');
            const ifcEmpty = document.getElementById('modalIfcEmpty');
            const hasIfc = Boolean(ctx.ifcUrl && ctx.ifcUrl !== '#');
            const showViewer = hasIfc || forceIfcUploadView || !ctx.discipline;

            if (showViewer) {
                if (ifcEmpty) ifcEmpty.style.display = 'none';
                if (ifcFrame) {
                    ifcFrame.style.display = 'block';
                    const targetSrc = buildIfcViewerUrl(ctx.ifcUrl, ctx.displayTitle, true, true, !forceIfcUploadView);
                    if (loadedModalIfcSrc !== targetSrc) {
                        ifcFrame.src = targetSrc;
                        loadedModalIfcSrc = targetSrc;
                    }
                }
            } else {
                if (ifcFrame) {
                    ifcFrame.style.display = 'none';
                    if (loadedModalIfcSrc) {
                        ifcFrame.src = 'about:blank';
                        loadedModalIfcSrc = '';
                    }
                }
                if (ifcEmpty) ifcEmpty.style.display = 'flex';
            }
        }

        if (isPdf) {
            const pdfFrame = document.getElementById('modalPdfFrame');
            const pdfEmpty = document.getElementById('modalPdfEmpty');
            const hasPdf = Boolean(ctx.pdfUrl && ctx.pdfUrl !== '#');

            if (hasPdf) {
                if (pdfEmpty) pdfEmpty.style.display = 'none';
                if (pdfFrame) {
                    pdfFrame.style.display = 'block';
                    const targetPdfSrc = buildPdfViewerUrl(ctx.pdfUrl, ctx.pdfLabel);
                    if (loadedModalPdfSrc !== targetPdfSrc) {
                        pdfFrame.src = targetPdfSrc;
                        loadedModalPdfSrc = targetPdfSrc;
                    }
                }
            } else {
                if (pdfFrame) {
                    pdfFrame.style.display = 'none';
                    if (loadedModalPdfSrc) {
                        pdfFrame.src = 'about:blank';
                        loadedModalPdfSrc = '';
                    }
                }
                if (pdfEmpty) pdfEmpty.style.display = 'flex';
            }
        }
    };

    window.forceOpenIfcUploader = function() {
        forceIfcUploadView = true;
        setModalViewMode('3d');
    };

    window.handleModalPdfAction = function() {
        const ctx = getActiveContext();
        if (!ctx || !ctx.pdfUrl || ctx.pdfUrl === '#') return;
        setModalViewMode('pdf');
    };

    window.selectProjectDiscipline = function(disciplineKey) {
        const project = projectData[currentProjectId];
        if (!project || !Array.isArray(project.disciplines)) return;
        if (currentDisciplineKey === disciplineKey) return;

        currentDisciplineKey = disciplineKey;
        forceIfcUploadView = false;
        loadedModalIfcSrc = '';
        loadedModalPdfSrc = '';

        const ifcFrame = document.getElementById('modalIfcFrame');
        if (ifcFrame) ifcFrame.src = 'about:blank';
        const pdfFrame = document.getElementById('modalPdfFrame');
        if (pdfFrame) pdfFrame.src = 'about:blank';

        renderDisciplineTabs(project);
        const ctx = getActiveContext();
        applyContextDetailsToModal(ctx);

        const preferredMode = (ctx.ifcUrl && ctx.ifcUrl !== '#')
            ? '3d'
            : ((ctx.pdfUrl && ctx.pdfUrl !== '#') ? 'pdf' : (ctx.images.length ? 'photos' : '3d'));
        setModalViewMode(preferredMode);

        if (typeof lucide !== 'undefined') lucide.createIcons();
        if (window.refreshCursor) window.refreshCursor();
    };

    window.openProjectModal = function(projectId, initialMode = 'auto') {
        const project = projectData[projectId];
        if (!project) return;

        const projectChanged = currentProjectId !== projectId;
        currentProjectId = projectId;
        forceIfcUploadView = false;

        if (Array.isArray(project.disciplines) && project.disciplines.length) {
            currentDisciplineKey = project.defaultDiscipline || project.disciplines[0].key;
        } else {
            currentDisciplineKey = null;
        }

        if (projectChanged) {
            loadedModalIfcSrc = '';
            loadedModalPdfSrc = '';
            const ifcFrame = document.getElementById('modalIfcFrame');
            if (ifcFrame) ifcFrame.src = 'about:blank';
            const pdfFrame = document.getElementById('modalPdfFrame');
            if (pdfFrame) pdfFrame.src = 'about:blank';
        }

        renderDisciplineTabs(project);
        const ctx = getActiveContext();
        applyContextDetailsToModal(ctx);

        let resolvedMode = initialMode;
        if (resolvedMode === 'auto') {
            if (ctx.ifcUrl && ctx.ifcUrl !== '#') {
                resolvedMode = '3d';
            } else if (ctx.pdfUrl && ctx.pdfUrl !== '#') {
                resolvedMode = 'pdf';
            } else if (ctx.images.length) {
                resolvedMode = 'photos';
            } else {
                resolvedMode = '3d';
            }
        }

        setModalViewMode(resolvedMode);

        const modal = document.getElementById('projectModal');
        if (modal) {
            modal.style.display = "flex";
            syncBodyScrollLock();
        }
        
        if (typeof lucide !== 'undefined') lucide.createIcons();
        if (window.refreshCursor) window.refreshCursor();
    };

    function updateModalImage() {
        const mainImg = document.getElementById('modalMainImg');
        if (!mainImg || !currentProjectImages.length) return;

        mainImg.style.opacity = '0';
        mainImg.style.transform = 'scale(0.97)';
        
        setTimeout(() => {
            mainImg.src = currentProjectImages[currentImageIndex];
            mainImg.style.opacity = '1';
            mainImg.style.transform = 'scale(1)';
        }, 150);

        const photoCounter = document.getElementById('modalPhotoCounter');
        if (photoCounter) {
            photoCounter.textContent = `${currentImageIndex + 1} / ${currentProjectImages.length}`;
        }

        document.querySelectorAll('.modal-thumbnails img').forEach((thumb, idx) => {
            if (idx === currentImageIndex) thumb.classList.add('active-thumb');
            else thumb.classList.remove('active-thumb');
        });
    }

    function renderThumbnails() {
        const thumbsContainer = document.getElementById('modalThumbnails');
        if (!thumbsContainer) return;
        thumbsContainer.innerHTML = '';

        currentProjectImages.forEach((imgUrl, index) => {
            const thumb = document.createElement('img');
            thumb.src = imgUrl;
            thumb.alt = `Miniatura ${index + 1}`;
            if (index === currentImageIndex) thumb.classList.add('active-thumb');
            thumb.onclick = () => {
                currentImageIndex = index;
                updateModalImage();
            };
            thumbsContainer.appendChild(thumb);
        });
    }

    window.nextImage = function() {
        if (!currentProjectImages.length) return;
        currentImageIndex = (currentImageIndex + 1) % currentProjectImages.length;
        updateModalImage();
    };

    window.prevImage = function() {
        if (!currentProjectImages.length) return;
        currentImageIndex = (currentImageIndex - 1 + currentProjectImages.length) % currentProjectImages.length;
        updateModalImage();
    };

    window.nextProject = function() {
        if (projectOrder.length <= 1) return;
        const currentIndex = projectOrder.indexOf(currentProjectId);
        const nextIndex = (currentIndex + 1) % projectOrder.length;
        openProjectModal(projectOrder[nextIndex], 'auto');
    };

    window.prevProject = function() {
        if (projectOrder.length <= 1) return;
        const currentIndex = projectOrder.indexOf(currentProjectId);
        const prevIndex = (currentIndex - 1 + projectOrder.length) % projectOrder.length;
        openProjectModal(projectOrder[prevIndex], 'auto');
    };

    window.closeModal = function() {
        const modal = document.getElementById('projectModal');
        if (modal) modal.style.display = "none";

        const ifcFrame = document.getElementById('modalIfcFrame');
        if (ifcFrame) ifcFrame.src = 'about:blank';
        loadedModalIfcSrc = '';

        const pdfFrame = document.getElementById('modalPdfFrame');
        if (pdfFrame) pdfFrame.src = 'about:blank';
        loadedModalPdfSrc = '';

        syncBodyScrollLock();
    };

    /* MODAL DEDICADO DO VISUALIZADOR BIM 3D EM TELA CHEIA */
    function getIfcProjects() {
        const list = [];
        projectOrder.forEach(id => {
            const p = projectData[id];
            if (!p) return;
            if (Array.isArray(p.disciplines) && p.disciplines.length) {
                p.disciplines.forEach(d => {
                    if (d.ifcUrl && d.ifcUrl !== '#') {
                        list.push({
                            title: `${p.title} — ${d.label}`,
                            ifcUrl: d.ifcUrl
                        });
                    }
                });
            } else if (p.ifcUrl && p.ifcUrl !== '#') {
                list.push({
                    title: p.title,
                    ifcUrl: p.ifcUrl
                });
            }
        });
        return list;
    }

    function populateIfcSelector(selectedUrl, displayTitle) {
        const selector = document.getElementById('ifcModelSelector');
        const titleEl = document.getElementById('ifcViewerModalTitle');
        if (titleEl) titleEl.textContent = displayTitle || 'Visualizador BIM 3D (IFC)';
        if (!selector) return;

        const ifcProjects = getIfcProjects();
        if (ifcProjects.length <= 1) {
            selector.style.display = 'none';
            selector.innerHTML = '';
            return;
        }

        selector.style.display = 'inline-block';
        selector.innerHTML = '';

        ifcProjects.forEach(p => {
            const opt = document.createElement('option');
            opt.value = p.ifcUrl;
            opt.dataset.title = p.title;
            opt.textContent = `${p.title} (${p.ifcUrl.split('/').pop()})`;
            selector.appendChild(opt);
        });

        const uploadOpt = document.createElement('option');
        uploadOpt.value = '__upload__';
        uploadOpt.dataset.title = 'Arquivo .IFC Local';
        uploadOpt.textContent = 'Carregar arquivo .IFC do dispositivo...';
        selector.appendChild(uploadOpt);

        if (selectedUrl) {
            const matchingOption = Array.from(selector.options).find(o => o.value === selectedUrl);
            if (matchingOption) {
                selector.value = selectedUrl;
            } else {
                const customOpt = document.createElement('option');
                customOpt.value = selectedUrl;
                customOpt.dataset.title = selectedUrl.split('/').pop();
                customOpt.textContent = selectedUrl.split('/').pop();
                selector.insertBefore(customOpt, uploadOpt);
                selector.value = selectedUrl;
            }
        } else {
            selector.value = '__upload__';
        }
    }

    function loadIntoFullscreenFrame(ifcUrl, title) {
        const frame = document.getElementById('ifcFullscreenFrame');
        const newTabLink = document.getElementById('ifcOpenNewTab');
        if (newTabLink) {
            newTabLink.href = buildIfcViewerUrl(ifcUrl, title, false, false, false);
        }
        if (!frame) return;

        if (loadedFullscreenIfc && frame.contentWindow) {
            frame.contentWindow.postMessage({
                type: 'vjbim-load-ifc',
                url: ifcUrl || '',
                name: title || ''
            }, '*');
        } else {
            frame.src = buildIfcViewerUrl(ifcUrl, title, false, true, true);
            loadedFullscreenIfc = true;
        }
    }

    window.openIfcViewerModal = function(ifcUrl, title) {
        let resolvedUrl = ifcUrl;
        let resolvedTitle = title;

        if (resolvedUrl === undefined) {
            const defaultIfc = getIfcProjects()[0];
            if (defaultIfc) {
                resolvedUrl = defaultIfc.ifcUrl;
                resolvedTitle = defaultIfc.title;
            } else {
                resolvedUrl = '';
                resolvedTitle = 'Visualizador BIM 3D (IFC)';
            }
        }

        populateIfcSelector(resolvedUrl, resolvedTitle);
        loadIntoFullscreenFrame(resolvedUrl, resolvedTitle);

        const ifcModal = document.getElementById('ifcViewerModal');
        if (ifcModal) {
            ifcModal.style.display = 'flex';
            syncBodyScrollLock();
        }

        if (typeof lucide !== 'undefined') lucide.createIcons();
        if (window.refreshCursor) window.refreshCursor();
    };

    window.expandCurrentProjectStage = function() {
        const ctx = getActiveContext();
        if (!ctx) return;

        if (currentModalViewMode === 'pdf' && ctx.pdfUrl && ctx.pdfUrl !== '#') {
            expandCurrentProjectPdf();
            return;
        }

        expandCurrentProject3d();
    };

    window.expandCurrentProjectPdf = function() {
        const ctx = getActiveContext();
        if (!ctx || !ctx.pdfUrl || ctx.pdfUrl === '#') return;

        const projectModal = document.getElementById('projectModal');
        const modalPdfFrame = document.getElementById('modalPdfFrame');
        if (modalPdfFrame) modalPdfFrame.src = 'about:blank';
        loadedModalPdfSrc = '';

        if (projectModal && projectModal.style.display === 'flex') {
            reopenProjectModalOnPdfClose = true;
            projectModal.style.display = 'none';
        } else {
            reopenProjectModalOnPdfClose = false;
        }

        const pdfTitle = document.getElementById('pdfViewerModalTitle');
        if (pdfTitle) pdfTitle.textContent = ctx.pdfLabel || ctx.displayTitle;

        const frame = document.getElementById('pdfFullscreenFrame');
        if (frame) {
            frame.src = buildPdfViewerUrl(ctx.pdfUrl, ctx.pdfLabel);
        }

        const pdfModal = document.getElementById('pdfViewerModal');
        if (pdfModal) {
            pdfModal.style.display = 'flex';
            syncBodyScrollLock();
        }

        if (typeof lucide !== 'undefined') lucide.createIcons();
        if (window.refreshCursor) window.refreshCursor();
    };

    window.closePdfViewerModal = function() {
        const pdfModal = document.getElementById('pdfViewerModal');
        if (pdfModal) pdfModal.style.display = 'none';

        const frame = document.getElementById('pdfFullscreenFrame');
        if (frame) frame.src = 'about:blank';

        if (reopenProjectModalOnPdfClose) {
            reopenProjectModalOnPdfClose = false;
            const projectModal = document.getElementById('projectModal');
            if (projectModal) {
                projectModal.style.display = 'flex';
                setModalViewMode('pdf');
            }
        }

        syncBodyScrollLock();
    };

    window.expandCurrentProject3d = function() {
        const ctx = getActiveContext();
        if (!ctx) return;

        const projectModal = document.getElementById('projectModal');
        const modalIfcFrame = document.getElementById('modalIfcFrame');
        if (modalIfcFrame) modalIfcFrame.src = 'about:blank';
        loadedModalIfcSrc = '';

        const modalPdfFrame = document.getElementById('modalPdfFrame');
        if (modalPdfFrame) modalPdfFrame.src = 'about:blank';
        loadedModalPdfSrc = '';

        if (projectModal && projectModal.style.display === 'flex') {
            reopenProjectModalOnIfcClose = true;
            projectModal.style.display = 'none';
        } else {
            reopenProjectModalOnIfcClose = false;
        }

        openIfcViewerModal(ctx.ifcUrl || '', ctx.displayTitle);
    };

    window.closeIfcViewerModal = function() {
        const ifcModal = document.getElementById('ifcViewerModal');
        if (ifcModal) ifcModal.style.display = 'none';

        const frame = document.getElementById('ifcFullscreenFrame');
        if (frame) frame.src = 'about:blank';
        loadedFullscreenIfc = false;

        if (reopenProjectModalOnIfcClose) {
            reopenProjectModalOnIfcClose = false;
            const projectModal = document.getElementById('projectModal');
            if (projectModal) {
                projectModal.style.display = 'flex';
                setModalViewMode(currentModalViewMode || '3d');
            }
        }

        syncBodyScrollLock();
    };

    const ifcModelSelector = document.getElementById('ifcModelSelector');
    if (ifcModelSelector) {
        ifcModelSelector.addEventListener('change', (e) => {
            const selectedOpt = e.target.selectedOptions[0];
            const val = e.target.value;
            const selectedTitle = selectedOpt?.dataset?.title || '';
            if (val === '__upload__') {
                loadIntoFullscreenFrame('', 'Selecione um arquivo .IFC');
            } else {
                loadIntoFullscreenFrame(val, selectedTitle);
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        const ifcModal = document.getElementById('ifcViewerModal');
        const pdfModal = document.getElementById('pdfViewerModal');
        const projectModal = document.getElementById('projectModal');

        const isViewingPdf = (pdfModal && pdfModal.style.display === 'flex') ||
            (projectModal && projectModal.style.display === 'flex' && currentModalViewMode === 'pdf');

        if (isViewingPdf && (e.ctrlKey || e.metaKey) && ['s', 'p'].includes(e.key.toLowerCase())) {
            e.preventDefault();
            return;
        }

        if (pdfModal && pdfModal.style.display === 'flex') {
            if (e.key === 'Escape') closePdfViewerModal();
            return;
        }

        if (ifcModal && ifcModal.style.display === 'flex') {
            if (e.key === 'Escape') closeIfcViewerModal();
            return;
        }

        if (projectModal && projectModal.style.display === 'flex') {
            if (e.key === 'Escape') closeModal();
            if (currentModalViewMode === 'photos') {
                if (e.key === 'ArrowRight') nextImage();
                if (e.key === 'ArrowLeft') prevImage();
            }
        }
    });

    window.addEventListener('message', (event) => {
        if (event.data?.type !== 'vjbim-escape') return;
        const ifcModal = document.getElementById('ifcViewerModal');
        const pdfModal = document.getElementById('pdfViewerModal');
        const projectModal = document.getElementById('projectModal');
        if (pdfModal && pdfModal.style.display === 'flex') {
            closePdfViewerModal();
        } else if (ifcModal && ifcModal.style.display === 'flex') {
            closeIfcViewerModal();
        } else if (projectModal && projectModal.style.display === 'flex') {
            closeModal();
        }
    });

    /* 6. FORMULÁRIO WHATSAPP */
    const whatsappForm = document.getElementById('whatsappForm');
    if (whatsappForm) {
        whatsappForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const message = document.getElementById('message').value;
            const phone = "5586995921453";
            const text = encodeURIComponent(`Olá Valdeci, meu nome é ${name}.\n\n${message}`);
            window.open(`https://wa.me/${phone}?text=${text}`, '_blank', 'noopener');
        });
    }

    /* 7. ANIMAÇÕES DE INTERSEÇÃO (SCROLL) */
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    const scrollObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    animateElements.forEach(el => scrollObserver.observe(el));

    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    revealElements.forEach(el => revealObserver.observe(el));

    /* 8. NAVBAR E BARRA DE PROGRESSO COM RAF */
    const navbar = document.querySelector('.navbar');
    const progressBar = document.getElementById('scroll-progress');
    let scrollTicking = false;

    const updateScrollUI = () => {
        const scrollY = window.scrollY || window.pageYOffset;
        if (navbar) {
            navbar.classList.toggle('scrolled', scrollY > 40);
        }
        if (progressBar) {
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const pct = height > 0 ? (scrollY / height) * 100 : 0;
            progressBar.style.width = `${pct}%`;
        }
        scrollTicking = false;
    };

    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            scrollTicking = true;
            requestAnimationFrame(updateScrollUI);
        }
    }, { passive: true });
    updateScrollUI();

    /* 9. MENU MOBILE COM OVERLAY */
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinksContainer = document.querySelector('.nav-links');
    const navOverlay = document.getElementById('navOverlay');

    function openMobileMenu() {
        if (navLinksContainer) navLinksContainer.classList.add('menu-open');
        if (navOverlay) navOverlay.classList.add('active');
        if (mobileBtn) mobileBtn.innerHTML = '<i data-lucide="x"></i>';
        document.body.style.overflow = 'hidden';
        if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    window.closeMobileMenu = function() {
        if (navLinksContainer) navLinksContainer.classList.remove('menu-open');
        if (navOverlay) navOverlay.classList.remove('active');
        if (mobileBtn) mobileBtn.innerHTML = '<i data-lucide="menu"></i>';
        document.body.style.overflow = '';
        if (typeof lucide !== 'undefined') lucide.createIcons();
    };

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            if (navLinksContainer && navLinksContainer.classList.contains('menu-open')) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });
    }

    if (navOverlay) {
        navOverlay.addEventListener('click', closeMobileMenu);
    }

    /* 10. ATUALIZAR LINK ATIVO NO MENU AO ROLAR */
    const sections = document.querySelectorAll('section[id]');
    const navObserverOptions = { root: null, rootMargin: '-20% 0px -70% 0px', threshold: 0 };
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute('id');
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
                });
            }
        });
    }, navObserverOptions);
    sections.forEach(section => navObserver.observe(section));
});
