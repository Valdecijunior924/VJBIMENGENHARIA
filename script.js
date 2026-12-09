document.addEventListener('DOMContentLoaded', () => {

    /* 1. CURSOR CUSTOMIZADO */
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    const body = document.body;
    
    if (window.innerWidth > 992 && cursorDot && cursorOutline) {
        const moveCursor = (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 180, fill: "forwards" });

            // Lógica para mudar cor do cursor em áreas escuras
            const target = e.target;
            if (target && (target.closest('.dark-area') || target.closest('.hero-with-bg') || target.closest('.modal-gallery-side') || target.closest('.modal-ifc-window'))) {
                body.classList.add('cursor-white');
            } else {
                body.classList.remove('cursor-white');
            }
        };

        window.addEventListener('mousemove', moveCursor);

        // Ocultar cursor customizado ao entrar nos iframes 3D ou PDF para evitar travamento na borda
        ['modalIfcFrame', 'modalPdfFrame', 'ifcFullscreenFrame'].forEach(frameId => {
            const frame = document.getElementById(frameId);
            if (!frame) return;
            frame.addEventListener('mouseenter', () => body.classList.add('cursor-hidden'));
            frame.addEventListener('mouseleave', () => body.classList.remove('cursor-hidden'));
        });

        // Elementos que ativam o estado de hover do cursor
        const updateHoverElements = () => {
            const hoverElements = document.querySelectorAll('a, button, .service-card, .project-card-modern, .portfolio-filter-btn, input, textarea, label, .tab-btn, .close-modal, .close-modal-btn, .modal-nav-btn, .modal-quick-nav-btn, .stage-tab-btn, .stage-expand-btn, .btn-card-3d, .btn-ifc-viewer, .discipline-tab-btn, .btn-empty-action, .pdf-bar-btn');
            hoverElements.forEach(el => {
                el.addEventListener('mouseenter', () => {
                    cursorOutline.classList.add('hover-active');
                });
                el.addEventListener('mouseleave', () => {
                    cursorOutline.classList.remove('hover-active');
                });
            });
        };
        updateHoverElements();

        // Re-inicializar hover para elementos dinâmicos
        window.refreshCursor = updateHoverElements;
    }

    // Inicializar ícones (Lucide)
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    /* 2. ROLAGEM SUAVE CUSTOMIZADA (SMOOTH SCROLL WITH EASING) */
    const navLinksList = document.querySelectorAll('.nav-links a, .logo, .hero-btns a[href^="#"]');
    const easeInOutCubic = (t) => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;

    const smoothScrollTo = (targetY, duration) => {
        const startY = window.pageYOffset;
        const distance = targetY - startY;
        let startTime = null;

        const animation = (currentTime) => {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const progress = Math.min(timeElapsed / duration, 1);
            const ease = easeInOutCubic(progress);
            
            window.scrollTo(0, startY + distance * ease);

            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            }
        };

        requestAnimationFrame(animation);
    };

    navLinksList.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href && href.startsWith('#')) {
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    e.preventDefault();
                    const headerHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetElement.offsetTop - (headerHeight - 5);
                    
                    smoothScrollTo(targetPosition, 700);

                    // Fechar menu mobile se estiver aberto
                    closeMobileMenu();
                }
            }
        });
    });

    /* 3. LÓGICA DAS ABAS (ÁREAS DE ATUAÇÃO) */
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
        }
        evt.currentTarget.classList.add("active");
        if (typeof lucide !== 'undefined') lucide.createIcons();
    };

    /* 4. DADOS COMPLETOS DO PORTFÓLIO */
    const projectData = {
        casaFinanciada53: {
            id: 'casaFinanciada53',
            title: "CASA FINANCIADA - 53,02 m²",
            category: "Edificações & BIM",
            categoryKey: "estrutural",
            images: [],
            defaultDiscipline: "arq",
            disciplines: [
                {
                    key: "arq",
                    label: "Arquitetura",
                    icon: "home",
                    ready: true,
                    ifcUrl: "ifc/casa-financiada-53m2/arq.ifc",
                    pdfUrl: "pdf/casa-financiada-53m2/arq-pranchas.pdf",
                    pdfLabel: "Pranchas 01/02 e 02/02 — Arquitetura (53,02 m²)",
                    tags: ["Arquitetura", "Revit BIM", "IFC2x3", "53,02 m²", "Casa Financiada"],
                    specs: {
                        software: "Autodesk Revit 2025 (BIM / IFC)",
                        location: "Terreno 233,73 m² (8,00 x 30,00 m)",
                        discipline: "Projeto Arquitetônico Executivo",
                        status: "Concluído (IFC + Pranchas PDF)"
                    },
                    description: "Projeto arquitetônico executivo completo em BIM para residência unifamiliar financiada com 53,02 m² de área construída em lote de 233,73 m² (taxa de ocupação de 22,68% e permeabilidade de 67,91%). Contempla 2 quartos, sala de estar/jantar, cozinha, banheiro, hall, área de serviços e varanda, com cobertura em telha romana (27%).",
                    highlights: [
                        "Planta baixa otimizada: Quarto 01 (10,26 m²), Quarto 02 (7,83 m²), Sala Estar/Jantar (10,22 m²), Cozinha (7,98 m²), Banheiro (2,15 m²), Área de Serviços (2,85 m²) e Varanda (3,67 m²).",
                        "Folha 01/02: Locação e Situação, Planta Baixa, Cobertura (70,62 m²), Vista 3D Explodida, Quadro de Áreas, Tabelas de Esquadrias e Detalhes de Calçada/Rampa.",
                        "Folha 02/02: 4 Fachadas detalhadas (Frontal, Posterior, Esquerda e Direita) e 4 Cortes longitudinais e transversais (Cortes A, B, C e D)."
                    ]
                },
                {
                    key: "est",
                    label: "Estrutural",
                    icon: "layers",
                    ready: false,
                    ifcUrl: "",
                    pdfUrl: "",
                    tags: ["Estrutural", "Concreto Armado", "BIM", "Compatibilização"],
                    specs: {
                        software: "Revit / AltoQi Eberick",
                        location: "Casa Financiada - 53,02 m²",
                        discipline: "Projeto Estrutural",
                        status: "Aguardando envio (IFC / PDF)"
                    },
                    description: "Disciplina estrutural da residência financiada de 53,02 m², abrangendo fundações rasas, vigas baldrame, pilares de amarração, cintas superiores e estrutura de apoio da cobertura compatibilizadas ao modelo arquitetônico.",
                    highlights: [
                        "Compatibilização direta com vãos de portas e janelas da arquitetura.",
                        "Otimização do consumo de concreto armado e aço para padrão habitacional.",
                        "Pranchas executivas e modelo 3D IFC estrutural em preparação para publicação."
                    ]
                },
                {
                    key: "ele",
                    label: "Elétrico",
                    icon: "zap",
                    ready: false,
                    ifcUrl: "",
                    pdfUrl: "",
                    tags: ["Elétrico", "Instalações", "NBR 5410", "BIM MEP"],
                    specs: {
                        software: "Autodesk Revit MEP",
                        location: "Casa Financiada - 53,02 m²",
                        discipline: "Instalações Elétricas",
                        status: "Aguardando envio (IFC / PDF)"
                    },
                    description: "Projeto de instalações elétricas residenciais de baixa tensão em conformidade com a NBR 5410, contemplando quadro de distribuição, divisão de circuitos de iluminação, TUGs, TUEs e sistema de aterramento.",
                    highlights: [
                        "Dimensionamento de eletrodutos, condutores e proteções DR/DPS.",
                        "Posicionamento de pontos compatibilizado com esquadrias e mobiliário.",
                        "Pranchas executivas e modelo 3D IFC elétrico em preparação para publicação."
                    ]
                },
                {
                    key: "hsa",
                    label: "Hidrossanitário",
                    icon: "droplets",
                    ready: false,
                    ifcUrl: "",
                    pdfUrl: "",
                    tags: ["Hidrossanitário", "Água Fria", "Esgoto", "BIM MEP"],
                    specs: {
                        software: "Autodesk Revit MEP",
                        location: "Casa Financiada - 53,02 m²",
                        discipline: "Instalações Hidrossanitárias",
                        status: "Aguardando envio (IFC / PDF)"
                    },
                    description: "Projeto de instalações hidrossanitárias com alimentação predial, reservatório superior, rede de água fria, ramais de esgoto sanitário, ventilação, caixas de passagem/gordura e drenagem pluvial.",
                    highlights: [
                        "Traçado das áreas molhadas (banheiro, cozinha e área de serviços) sem interferência estrutural.",
                        "Detalhamento isométrico de água fria, esgoto e dimensionamento de reservação.",
                        "Pranchas executivas e modelo 3D IFC hidrossanitário em preparação para publicação."
                    ]
                }
            ]
        },
        projeto1: {
            id: 'projeto1',
            title: "Terraplenagem Condomínio Ville",
            category: "Loteamentos & Terraplenagem",
            categoryKey: "loteamento",
            description: "Projeto executivo completo de terraplenagem para condomínio fechado horizontal de alto padrão. O modelo contemplou a otimização de volumes de corte e aterro com minimização de bota-fora (-18%), definição precisa de greides viários, plataformas de quadras e projeto de taludes com proteção vegetal.",
            tags: ["Terraplenagem", "Civil 3D", "Loteamento", "BIM 3D", "Topografia"],
            specs: {
                software: "Autodesk Civil 3D, Infraworks",
                location: "Teresina - PI",
                discipline: "Infraestrutura & Terraplenagem",
                status: "Aprovado / Executado"
            },
            highlights: [
                "Balanço de massas com redução de 18% no volume de empréstimo/bota-fora.",
                "Modelagem tridimensional dos platôs de lotes e sistema viário integrado.",
                "Compatibilização direta com o traçado das redes de drenagem pluvial."
            ],
            images: [
                "https://images.unsplash.com/photo-1591393223703-56fe1347ac62?q=80&w=1200", 
                "https://images.unsplash.com/photo-1541888086425-d81bb19240f5?q=80&w=1200", 
                "https://images.unsplash.com/photo-1504307651254-35680f336efd?q=80&w=1200"  
            ],
            pdfUrl: "#",
            ifcUrl: "" // Ex: "ifc/residencia.ifc"
        },
        projeto2: {
            id: 'projeto2',
            title: "Rede de Água Loteamento Sol",
            category: "Saneamento & Drenagem",
            categoryKey: "saneamento",
            description: "Dimensionamento hidráulico da rede de abastecimento de água potável para loteamento urbano com mais de 350 unidades. Inclui simulação hidráulica em regime permanente e transitório no Epanet, setorização de manobra, válvulas redutoras de pressão (VRP) e aprovação plena na concessionária local.",
            tags: ["Hidráulica", "Saneamento", "Epanet", "Loteamento", "Abastecimento"],
            specs: {
                software: "Epanet, AutoCAD Civil 3D, QGIS",
                location: "Piauí",
                discipline: "Redes Hidráulicas Urbanas",
                status: "Aprovado pela Concessionária"
            },
            highlights: [
                "Pressões estáticas e dinâmicas rigorosamente dentro dos parâmetros da NBR 12218.",
                "Divisão em distritos de medição e controle de vazão (DMCs) para reduzir perdas.",
                "Pranchas executivas em planta e perfil com detalhamento de conexões e registros."
            ],
            images: [
                "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1200",
                "https://images.unsplash.com/photo-1500313360431-7589d700388d?q=80&w=1200",
                "https://images.unsplash.com/photo-1541888086425-d81bb19240f5?q=80&w=1200"
            ],
            pdfUrl: "#",
            ifcUrl: ""
        },
        projeto3: {
            id: 'projeto3',
            title: "Drenagem Urbana & Bacia de Detenção",
            category: "Saneamento & Drenagem",
            categoryKey: "saneamento",
            description: "Estudo hidrológico e projeto de micro e macrodrenagem de águas pluviais para bacia de contribuição urbana de 45 hectares. Dimensionamento de sarjetas, bocas de lobo, galerias celulares pré-moldadas em concreto e bacia de detenção para amortecimento de pico de cheias.",
            tags: ["Drenagem Pluvial", "Civil 3D", "Macrodrenagem", "Bacias de Retenção"],
            specs: {
                software: "Civil 3D, Storm & Sanitary Analysis (SSA)",
                location: "Teresina - PI",
                discipline: "Engenharia Hidrotécnica",
                status: "Projeto Executivo Finalizado"
            },
            highlights: [
                "Tempo de recorrência (TR) de 25 anos para galerias e 50 anos para a bacia de detenção.",
                "Redução do hidrograma de cheia de saída para evitar sobrecarga a jusante.",
                "Dissipadores de energia e poços de visita com transições hidráulicas eficientes."
            ],
            images: [
                "https://images.unsplash.com/photo-1541888086425-d81bb19240f5?q=80&w=1200",
                "https://images.unsplash.com/photo-1591393223703-56fe1347ac62?q=80&w=1200",
                "https://images.unsplash.com/photo-1504307651254-35680f336efd?q=80&w=1200"
            ],
            pdfUrl: "#",
            ifcUrl: ""
        },
        projeto4: {
            id: 'projeto4',
            title: "Compatibilização BIM Residencial",
            category: "Estrutural & BIM",
            categoryKey: "estrutural",
            description: "Coordenação e compatibilização multidisciplinar em modelo federado BIM para edifício residencial multifamiliar. Detecção automática de interferências físicas (Clash Detection) entre a superestrutura de concreto armado, prumadas hidrossanitárias, dutos de climatização e bandejamentos elétricos.",
            tags: ["Coordenação BIM", "Navisworks", "Revit", "Clash Detection", "MEP"],
            specs: {
                software: "Autodesk Revit, Navisworks Manage",
                location: "Teresina - PI",
                discipline: "Gestão & Compatibilização BIM",
                status: "Obra em Andamento"
            },
            highlights: [
                "Identificação e solução prévia de 142 interferências antes da concretagem.",
                "Emissão de relatórios BCF para alinhamento em tempo real com os projetistas.",
                "Eliminação de furações não planejadas em vigas e lajes estruturais."
            ],
            images: [
                "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200",
                "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1200",
                "https://images.unsplash.com/photo-1500313360431-7589d700388d?q=80&w=1200"
            ],
            pdfUrl: "#",
            ifcUrl: "ifc/ESTRUT.ifc"
        },
        projeto5: {
            id: 'projeto5',
            title: "Rede Coletora de Esgoto & Elevatória",
            category: "Saneamento & Drenagem",
            categoryKey: "saneamento",
            description: "Projeto de sistema de esgotamento sanitário contemplando rede coletora por gravidade em tubos PVC Ocre, poços de visita, ramais condominiais e Estação Elevatória de Esgoto Bruto (EEE) com conjunto motobomba submersível e linha de recalque até o emissário geral.",
            tags: ["Esgoto Sanitário", "Estação Elevatória", "Civil 3D", "Saneamento"],
            specs: {
                software: "AutoCAD Civil 3D, Planilhas Automatizadas",
                location: "Região Metropolitana",
                discipline: "Infraestrutura Sanitária",
                status: "Aprovado pelos Órgãos Ambientais"
            },
            highlights: [
                "Profundidades e declividades calibradas para atender tensões trativas mínimas.",
                "Dimensionamento de poço de sucção da elevatória com controle de odores e decantação.",
                "Cálculo de golpe de aríete e dispositivos de alívio na linha de recalque."
            ],
            images: [
                "https://images.unsplash.com/photo-1504307651254-35680f336efd?q=80&w=1200",
                "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1200",
                "https://images.unsplash.com/photo-1591393223703-56fe1347ac62?q=80&w=1200"
            ],
            pdfUrl: "#",
            ifcUrl: ""
        },
        projeto6: {
            id: 'projeto6',
            title: "Edifício em Alvenaria Estrutural BIM",
            category: "Estrutural & BIM",
            categoryKey: "estrutural",
            description: "Modelagem estrutural e detalhamento construtivo de edifício de 4 pavimentos em alvenaria estrutural de blocos de concreto. O fluxo de trabalho BIM permitiu a modulação de fiadas 3D, posicionamento de grautes e vergas, e a extração automatizada de quantitativos exatos para aquisição de materiais.",
            tags: ["Alvenaria Estrutural", "Revit BIM", "Quantitativos", "Edificações"],
            specs: {
                software: "Revit, AltoQi Eberick, Navisworks",
                location: "Piauí",
                discipline: "Estrutural & Edificações",
                status: "Executado"
            },
            highlights: [
                "Modulação 3D fiada por fiada, eliminando quebras e desperdícios no canteiro.",
                "Detalhamento integrado das interfaces de ancoragem, cintas e lajes pré-moldadas.",
                "Lista de componentes e ferragens extraída diretamente do modelo com 100% de assertividade."
            ],
            images: [
                "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?q=80&w=1200",
                "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200",
                "https://images.unsplash.com/photo-1541888086425-d81bb19240f5?q=80&w=1200"
            ],
            pdfUrl: "#",
            ifcUrl: ""
        }
    };

    const projectOrder = ['casaFinanciada53', 'projeto1', 'projeto2', 'projeto3', 'projeto4', 'projeto5', 'projeto6'];

    /* 5. MODAL DE PROJETOS AVANÇADO + MULTI-DISCIPLINA + IFC & PDF IN-PAGE */
    let currentProjectId = 'casaFinanciada53';
    let currentDisciplineKey = null;
    let currentProjectImages = [];
    let currentImageIndex = 0;
    let currentModalViewMode = 'photos';
    let loadedModalIfcSrc = '';
    let loadedModalPdfSrc = '';
    let forceIfcUploadView = false;
    let loadedFullscreenIfc = false;

    function buildIfcViewerUrl(ifcUrl, title, compact = false, embed = true) {
        const search = new URLSearchParams();
        if (embed) search.set('embed', '1');
        if (compact) search.set('compact', '1');
        if (ifcUrl && ifcUrl !== '#') search.set('url', ifcUrl);
        if (title) search.set('nome', title);
        const query = search.toString();
        return query ? `visualizador-ifc.html?${query}` : 'visualizador-ifc.html';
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

        const counterEl = document.getElementById('modalProjectCounter');
        if (counterEl) {
            const currentIdx = projectOrder.indexOf(ctx.project.id) + 1;
            counterEl.textContent = `Projeto ${currentIdx} de ${projectOrder.length}`;
        }

        const descEl = document.getElementById('modalDescription');
        if (descEl) descEl.textContent = ctx.description;

        // Botão Pranchas Técnicas no rodapé
        const hasPdf = Boolean(ctx.pdfUrl && ctx.pdfUrl !== '#');
        const pdfBtn = document.getElementById('modalPdfLink');
        if (pdfBtn) {
            pdfBtn.classList.toggle('is-disabled', !hasPdf);
            const pdfSpan = pdfBtn.querySelector('span');
            if (pdfSpan) pdfSpan.textContent = hasPdf ? 'Pranchas (PDF)' : 'PDF em Breve';
        }

        // Indicadores nas abas do palco
        const hasIfc = Boolean(ctx.ifcUrl && ctx.ifcUrl !== '#');
        const dot3d = document.getElementById('stage3dDot');
        if (dot3d) dot3d.classList.toggle('visible', hasIfc);

        const dotPdf = document.getElementById('stagePdfDot');
        if (dotPdf) dotPdf.classList.toggle('visible', hasPdf);

        const tabPhotos = document.getElementById('stageTabPhotos');
        if (tabPhotos) tabPhotos.style.display = ctx.images.length ? 'inline-flex' : 'none';

        // Link dinâmico para WhatsApp
        const waLink = document.getElementById('modalWhatsappLink');
        if (waLink) {
            const waText = encodeURIComponent(`Olá Valdeci! Estive visualizando o projeto "${ctx.displayTitle}" no seu portfólio e gostaria de um orçamento para um projeto com características semelhantes.`);
            waLink.href = `https://wa.me/5586995921453?text=${waText}`;
        }

        // Ficha Técnica (Specs)
        const specs = ctx.specs || {};
        const softwareEl = document.getElementById('modalSpecSoftware');
        if (softwareEl) softwareEl.textContent = specs.software || '—';

        const locEl = document.getElementById('modalSpecLocation');
        if (locEl) locEl.textContent = specs.location || '—';

        const discEl = document.getElementById('modalSpecDiscipline');
        if (discEl) discEl.textContent = specs.discipline || '—';

        const statusEl = document.getElementById('modalSpecStatus');
        if (statusEl) statusEl.textContent = specs.status || '—';

        // Tags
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

        // Destaques Técnicos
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
        const anyModalOpen = (projectModal && projectModal.style.display === 'flex') ||
            (ifcModal && ifcModal.style.display === 'flex');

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

        // Configurar botão Expandir da barra do palco
        if (expandBtn) {
            const hasPdf = Boolean(ctx.pdfUrl && ctx.pdfUrl !== '#');
            if (isPdf) {
                expandBtn.style.display = hasPdf ? 'inline-flex' : 'none';
                expandBtn.title = 'Abrir Pranchas PDF em Tela Cheia';
                const sp = expandBtn.querySelector('span');
                if (sp) sp.textContent = 'Expandir PDF';
            } else {
                expandBtn.style.display = 'inline-flex';
                expandBtn.title = 'Abrir Visualizador 3D em Tela Cheia';
                const sp = expandBtn.querySelector('span');
                if (sp) sp.textContent = 'Expandir 3D';
            }
        }

        // Painel 3D IFC
        if (is3d) {
            const ifcFrame = document.getElementById('modalIfcFrame');
            const ifcEmpty = document.getElementById('modalIfcEmpty');
            const hasIfc = Boolean(ctx.ifcUrl && ctx.ifcUrl !== '#');
            const showViewer = hasIfc || forceIfcUploadView || !ctx.discipline;

            if (showViewer) {
                if (ifcEmpty) ifcEmpty.style.display = 'none';
                if (ifcFrame) {
                    ifcFrame.style.display = 'block';
                    const targetSrc = buildIfcViewerUrl(ctx.ifcUrl, ctx.displayTitle, true, true);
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

        // Painel Pranchas PDF
        if (isPdf) {
            const pdfFrame = document.getElementById('modalPdfFrame');
            const pdfBar = document.getElementById('modalPdfPaneBar');
            const pdfEmpty = document.getElementById('modalPdfEmpty');
            const pdfLabelEl = document.getElementById('modalPdfLabel');
            const pdfDown = document.getElementById('modalPdfDownload');
            const pdfExt = document.getElementById('modalPdfExternal');
            const hasPdf = Boolean(ctx.pdfUrl && ctx.pdfUrl !== '#');

            if (hasPdf) {
                if (pdfEmpty) pdfEmpty.style.display = 'none';
                if (pdfBar) pdfBar.style.display = 'flex';
                if (pdfLabelEl) pdfLabelEl.textContent = ctx.pdfLabel;
                if (pdfDown) pdfDown.href = ctx.pdfUrl;
                if (pdfExt) pdfExt.href = ctx.pdfUrl;
                if (pdfFrame) {
                    pdfFrame.style.display = 'block';
                    const targetPdfSrc = `${ctx.pdfUrl}#view=FitH`;
                    if (loadedModalPdfSrc !== targetPdfSrc) {
                        pdfFrame.src = targetPdfSrc;
                        loadedModalPdfSrc = targetPdfSrc;
                    }
                }
            } else {
                if (pdfBar) pdfBar.style.display = 'none';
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

        // Atualizar miniaturas ativas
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
        const currentIndex = projectOrder.indexOf(currentProjectId);
        const nextIndex = (currentIndex + 1) % projectOrder.length;
        openProjectModal(projectOrder[nextIndex], 'auto');
    };

    window.prevProject = function() {
        const currentIndex = projectOrder.indexOf(currentProjectId);
        const prevIndex = (currentIndex - 1 + projectOrder.length) % projectOrder.length;
        openProjectModal(projectOrder[prevIndex], 'auto');
    };

    window.closeModal = function() {
        const modal = document.getElementById('projectModal');
        if (modal) modal.style.display = "none";

        // Liberar contextos embutidos ao fechar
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

    function populateIfcSelector(selectedUrl) {
        const selector = document.getElementById('ifcModelSelector');
        if (!selector) return;
        selector.innerHTML = '';

        const ifcProjects = getIfcProjects();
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
            newTabLink.href = buildIfcViewerUrl(ifcUrl, title, false, false);
        }
        if (!frame) return;

        if (loadedFullscreenIfc && frame.contentWindow) {
            frame.contentWindow.postMessage({
                type: 'vjbim-load-ifc',
                url: ifcUrl || '',
                name: title || ''
            }, '*');
        } else {
            frame.src = buildIfcViewerUrl(ifcUrl, title, false, true);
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
                resolvedTitle = 'Arquivo .IFC Local';
            }
        }

        populateIfcSelector(resolvedUrl);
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
            window.open(ctx.pdfUrl, '_blank', 'noopener');
            return;
        }

        expandCurrentProject3d();
    };

    window.expandCurrentProject3d = function() {
        const ctx = getActiveContext();
        if (!ctx) return;

        // Pausa o contexto WebGL compacto do modal de projeto antes de abrir o tela cheia
        const modalIfcFrame = document.getElementById('modalIfcFrame');
        if (modalIfcFrame) modalIfcFrame.src = 'about:blank';
        loadedModalIfcSrc = '';
        if (currentModalViewMode === '3d') {
            setModalViewMode(ctx.pdfUrl && ctx.pdfUrl !== '#' ? 'pdf' : 'photos');
        }

        openIfcViewerModal(ctx.ifcUrl || '', ctx.displayTitle);
    };

    window.closeIfcViewerModal = function() {
        const ifcModal = document.getElementById('ifcViewerModal');
        if (ifcModal) ifcModal.style.display = 'none';

        const frame = document.getElementById('ifcFullscreenFrame');
        if (frame) frame.src = 'about:blank';
        loadedFullscreenIfc = false;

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

    // Fechar com ESC e Navegar com Setas do Teclado
    document.addEventListener('keydown', (e) => {
        const ifcModal = document.getElementById('ifcViewerModal');
        const projectModal = document.getElementById('projectModal');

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
        const projectModal = document.getElementById('projectModal');
        if (ifcModal && ifcModal.style.display === 'flex') {
            closeIfcViewerModal();
        } else if (projectModal && projectModal.style.display === 'flex') {
            closeModal();
        }
    });

    /* 6. FILTRO DE CATEGORIAS NO PORTFÓLIO */
    const filterButtons = document.querySelectorAll('.portfolio-filter-btn');
    const projectCards = document.querySelectorAll('.project-card-modern');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0) scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px) scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 250);
                }
            });

            if (window.refreshCursor) window.refreshCursor();
        });
    });

    /* 7. FORMULÁRIO WHATSAPP */
    const whatsappForm = document.getElementById('whatsappForm');
    if (whatsappForm) {
        whatsappForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const message = document.getElementById('message').value;
            const phone = "5586995921453";

            const text = encodeURIComponent(`Olá Engenheiro Valdeci, meu nome é ${name}.\n\n${message}`);
            const whatsappUrl = `https://wa.me/${phone}?text=${text}`;

            window.open(whatsappUrl, '_blank');
        });
    }

    /* 8. ANIMAÇÕES DE INTERSEÇÃO (SCROLL) */
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { threshold: 0.1 });

    animateElements.forEach(el => observer.observe(el));

    /* 9. NAVBAR E BARRA DE PROGRESSO */
    const navbar = document.querySelector('.navbar');
    const progressBar = document.getElementById('scroll-progress');

    window.addEventListener('scroll', () => {
        // Navbar scrolled state
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Progress bar
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if (progressBar) {
            progressBar.style.width = scrolled + "%";
        }
    });

    /* 10. MENU MOBILE COM OVERLAY */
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

    /* 11. ATUALIZAR LINK ATIVO NO MENU AO ROLAR */
    const sections = document.querySelectorAll('section[id]');
    const navObserverOptions = { root: null, rootMargin: '-20% 0px -70% 0px', threshold: 0 };
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute('id');
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${currentId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, navObserverOptions);
    sections.forEach(section => navObserver.observe(section));

    /* 12. EFEITO DE DIGITAÇÃO (TYPING EFFECT) */
    function typeEffect(element, text, speed = 40, delay = 500) {
        if (!element) return;
        let i = 0;
        element.textContent = '';
        element.classList.add('typing-active');
        
        setTimeout(() => {
            const timer = setInterval(() => {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    i++;
                } else {
                    clearInterval(timer);
                    element.classList.remove('typing-active');
                }
            }, speed);
        }, delay);
    }

    const heroTitle = document.getElementById('typing-title');
    const heroSubtitle = document.getElementById('typing-subtitle');

    if (heroTitle && heroSubtitle) {
        typeEffect(heroTitle, "Transformando infraestrutura através de dados e precisão.", 35, 600);
        setTimeout(() => {
            typeEffect(heroSubtitle, "Soluções em modelagem hidráulica, projetos de loteamento e gestão técnica com foco em viabilidade e inovação.", 20, 2500);
        }, 300);
    }

    /* 13. ANIMAÇÕES DE REVELAÇÃO (REVEAL ON SCROLL) */
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(el => revealObserver.observe(el));

    /* 14. PARALLAX SUTIL NO HERO */
    window.addEventListener('scroll', () => {
        const heroSection = document.querySelector('.hero-with-bg');
        if (heroSection) {
            const scrollPos = window.pageYOffset;
            if (scrollPos < window.innerHeight) {
                heroSection.style.backgroundPositionY = `${scrollPos * 0.4}px`;
            }
        }
    });

    /* 15. EFEITO 3D HOVER NOS CARDS DE SERVIÇO */
    const cards = document.querySelectorAll('.service-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -7;
            const rotateY = ((x - centerX) / centerX) * 7;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
        });
    });
});
