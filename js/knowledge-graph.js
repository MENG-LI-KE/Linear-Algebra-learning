// 知识图谱数据结构
const knowledgeGraphData = {
    chapters: [
        {
            id: 'ch1',
            title: '第一章',
            subtitle: '行列式',
            icon: '📐',
            color: '#667eea',
            sections: [
                { id: '1-1', title: '排列和逆序' },
                { id: '1-2', title: 'n 阶行列式' },
                {
                    id: '1-3',
                    title: '行列式的基本性质',
                    subsections: [
                        {
                            id: '1-3-1',
                            title: '行列式的数乘',
                            videoType: 'local',
                            videoPath: 'videos/1/1.3/1.3.1',
                            description: '数乘行列式，是用常数 k 乘以行列式的某一行或某一列，结果等于原行列式乘以 k。几何上，它对应 n 维平行多面体某一条棱的长度缩放 k 倍，其有向体积（面积）也随之缩放 k 倍；若对整个矩阵数乘 k，则所有维度缩放，体积变为原来的 kⁿ 倍。'
                        },
                        {
                            id: '1-3-2',
                            title: '行列式的倍加变换与混合积',
                            videoType: 'local',
                            videoPath: 'videos/1/1.3/1.3.2',
                            description: '三维行列式的本质是行向量的混合积，对应它们张成的平行六面体的有向体积。倍加变换（如将某行的 k 倍加到另一行）在几何上是对平行六面体做切变，仅改变形状与夹角，不改变底面积和高，因此行列式值（有向体积）保持不变，是行列式化简的核心依据。'
                        }
                    ]
                },
                {
                    id: '1-4',
                    title: '行列式按行 (列) 展开定理及拉普拉斯定理',
                    subsections: [
                        {
                            id: '1-4-1',
                            title: '行列式的展开的可视化',
                            videoType: 'local',
                            videoPath: 'videos/1/1.4/1.4.1',
                            description: '行列式展开是按某一行或一列，将元素与对应代数余子式相乘再求和，把n阶行列式降阶计算。几何上，是把n维有向体积分解为低维体积的加权组合，实现降阶求解，是计算行列式、关联秩与线性相关性的核心方法。'
                        }
                    ]
                },
                {
                    id: '1-5',
                    title: '克拉默法则',
                    subsections: [
                        {
                            id: '1-5-1',
                            title: '克拉默法则的可视化',
                            videoType: 'local',
                            videoPath: 'videos/1/1.5/1.5.1',
                            description: '克拉默法则是用行列式求解n阶线性方程组的方法：当系数矩阵的行列式D≠0时，方程组有唯一解，x_i = D_i/D，D_i是将第i列换为常数项列的行列式。几何上，它通过有向体积的比值直接给出解的分量，把解的求解转化为体积比例运算，直观体现线性代数的几何本质。'
                        }
                    ]
                }
            ]
        },
        {
            id: 'ch2',
            title: '第二章',
            subtitle: '矩阵',
            icon: '🧮',
            color: '#764ba2',
            sections: [
                { id: '2-1', title: '矩阵的概念' },
                {
                    id: '2-2',
                    title: '矩阵的运算',
                    subsections: [
                        {
                            id: '2-2-1',
                            title: '矩阵乘法可视化',
                            videoType: 'local',
                            videoPath: 'videos/2/2.2/2.2.1',
                            description: '矩阵乘法本质是线性变换的复合，几何上表示对向量空间依次施加旋转、伸缩、剪切等线性变换，最终结果等价于一次总变换。左乘矩阵代表变换顺序，先执行右侧矩阵变换，再执行左侧，因变换顺序不可互换，故矩阵乘法不满足交换律，是线性空间变换叠加的核心运算。'
                        }
                    ]
                },
                { id: '2-3', title: '分块矩阵' },
                { id: '2-4', title: '方阵的行列式、逆矩阵' },
                { 
                    id: '2-5', 
                    title: '初等变换与初等矩阵',
                    subsections: [
                        {
                            id: '2-5-1',
                            title: '初等行变换的几何意义',
                            videoType: 'local',
                            videoPath: 'videos/2/2.5/2.5.1',
                            description: '初等行变换包含交换两行、某行非零倍乘、行倍加三种操作。从几何上看，它是对矩阵行向量构成的行空间做保维、保秩的线性变换，不改变行空间的维数与矩阵的秩，也不改变对应线性方程组的解。本质是在不改动解空间的前提下，对行向量做平移、缩放与交换，便于化简求解。'
                        }
                    ]
                },
                { id: '2-6', title: '矩阵的秩' }
            ]
        },
        {
            id: 'ch3',
            title: '第三章',
            subtitle: '向量空间',
            icon: '📊',
            color: '#4facfe',
            sections: [
                { id: '3-1', title: '向量的概念及运算性质' },
                {
                    id: '3-2',
                    title: '向量组的线性相关性',
                    subsections: [
                        {
                            id: '3-2-1',
                            title: '向量组的线性相关的可视化',
                            videoType: 'local',
                            videoPath: 'videos/3/3.2/3.2.1',
                            description: '线性相关的几何本质是向量组维度坍缩：三维中，若三个向量线性相关，则它们共面，张成的平行六面体体积为0（对应行列式为0），空间维度从3坍缩为2；二维中则共线，面积为0。这表明存在冗余向量，无法张成满维度空间，而线性无关则恰好张成满维度。'
                        }
                    ]
                },
                { id: '3-3', title: '向量组线性相关性的判别定理' },
                { id: '3-4', title: '向量组的秩与极大无关组' },
                { id: '3-5', title: '向量空间的基本概念' }
            ]
        },
        {
            id: 'ch4',
            title: '第四章',
            subtitle: '线性方程组',
            icon: '🔄',
            color: '#43e97b',
            sections: [
                { id: '4-1', title: '线性方程组的基本概念' },
                {
                    id: '4-2',
                    title: '解线性方程组',
                    subsections: [
                        {
                            id: '4-2-1',
                            title: '线性方程组解的可视化',
                            videoType: 'local',
                            videoPath: 'videos/4/4.2/4.2.1',
                            description: '线性方程组 Ax=b 的解，几何上是方程对应超平面的公共交点：唯一解即超平面交于一点；无穷多解是交于直线、平面等；无解则无公共交点。从线性空间看，解存在当且仅当 b 落在 A 的列空间内，其通解为一个特解加上对应齐次方程组的零空间。'
                        }
                    ]
                },
                { id: '4-3', title: '齐次线性方程组解的结构' },
                { id: '4-4', title: '非齐次线性方程组解的结构' }
            ]
        },
        {
            id: 'ch5',
            title: '第五章',
            subtitle: '二次型',
            icon: '🎯',
            color: '#fa709a',
            sections: [
                { id: '5-1', title: '向量的内积' },
                { id: '5-2', title: '方阵的特征值与特征向量' },
                { id: '5-3', title: '相似矩阵' },
                { id: '5-4', title: '实对称矩阵的相似对角化' },
                { id: '5-5', title: '二次型及其标准形' },
                { id: '5-6', title: '正定二次型' }
            ]
        },
        {
            id: 'ch6',
            title: '第六章',
            subtitle: '其他交叉学科',
            icon: '🌐',
            color: '#f093fb',
            sections: []
        }
    ]
};

// 知识图谱类
class KnowledgeGraph {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.breadcrumb = document.getElementById('graph-breadcrumb');
        this.currentLevel = 0;
        this.currentChapter = null;
        this.currentSection = null;
        this.init();
    }

    init() {
        this.renderLevel0();
        this.initBreadcrumb();
    }

    // 初始化面包屑导航
    initBreadcrumb() {
        this.breadcrumb.addEventListener('click', (e) => {
            if (e.target.classList.contains('breadcrumb-item')) {
                const level = parseInt(e.target.dataset.level);
                this.navigateToLevel(level);
            }
        });
    }

    // 导航到指定层级
    navigateToLevel(level) {
        this.currentLevel = level;
        
        if (level === 0) {
            this.currentChapter = null;
            this.currentSection = null;
            this.renderLevel0();
        } else if (level === 1 && this.currentChapter) {
            this.currentSection = null;
            this.renderLevel1(this.currentChapter);
        } else if (level === 2 && this.currentSection) {
            this.renderLevel2(this.currentSection);
        }
        
        this.updateBreadcrumb();
    }

    // 更新面包屑导航
    updateBreadcrumb() {
        let html = '<span class="breadcrumb-item" data-level="0">全部章节</span>';
        
        if (this.currentChapter) {
            const chapter = knowledgeGraphData.chapters.find(ch => ch.id === this.currentChapter);
            html += `<span class="breadcrumb-separator">›</span>`;
            html += `<span class="breadcrumb-item ${this.currentLevel === 1 ? 'active' : ''}" data-level="1">${chapter.subtitle}</span>`;
        }
        
        if (this.currentSection && this.currentLevel >= 2) {
            const chapter = knowledgeGraphData.chapters.find(ch => ch.id === this.currentChapter);
            const section = chapter.sections.find(s => s.id === this.currentSection);
            html += `<span class="breadcrumb-separator">›</span>`;
            html += `<span class="breadcrumb-item active" data-level="2">${section.title}</span>`;
        }
        
        this.breadcrumb.innerHTML = html;
    }

    // 渲染第一层 - 章节概览
    renderLevel0() {
        this.container.innerHTML = '';
        this.container.className = 'knowledge-graph level-0';
        
        const nodesContainer = document.createElement('div');
        nodesContainer.className = 'graph-nodes';
        
        knowledgeGraphData.chapters.forEach((chapter, index) => {
            const node = document.createElement('div');
            node.className = 'graph-node chapter-node';
            node.style.animationDelay = `${index * 0.1}s`;
            
            // 第六章没有小节，特殊处理
            const sectionCount = chapter.sections.length > 0 ? `${chapter.sections.length} 节` : '待更新';
            
            node.innerHTML = `
                <div class="node-icon" style="background: ${chapter.color}">${chapter.icon}</div>
                <div class="node-content">
                    <h3 class="node-title">${chapter.title}</h3>
                    <p class="node-subtitle">${chapter.subtitle}</p>
                    <span class="node-count">${sectionCount}</span>
                </div>
                <div class="node-arrow">→</div>
            `;
            
            node.addEventListener('click', () => {
                // 第六章没有内容，不跳转
                if (chapter.sections.length === 0) {
                    return;
                }
                this.currentChapter = chapter.id;
                this.currentLevel = 1;
                this.renderLevel1(chapter.id);
                this.updateBreadcrumb();
            });
            
            nodesContainer.appendChild(node);
        });
        
        this.container.appendChild(nodesContainer);
    }

    // 渲染第二层 - 章节详情（二级目录）
    renderLevel1(chapterId) {
        const chapter = knowledgeGraphData.chapters.find(ch => ch.id === chapterId);
        if (!chapter) return;
        
        this.container.innerHTML = '';
        this.container.className = 'knowledge-graph level-1';
        
        // 章节标题
        const header = document.createElement('div');
        header.className = 'chapter-header';
        header.innerHTML = `
            <div class="chapter-icon-large" style="background: ${chapter.color}">${chapter.icon}</div>
            <div class="chapter-info">
                <h2>${chapter.title}</h2>
                <p>${chapter.subtitle}</p>
            </div>
        `;
        this.container.appendChild(header);
        
        // 小节列表
        const sectionsContainer = document.createElement('div');
        sectionsContainer.className = 'sections-grid';
        
        chapter.sections.forEach((section, index) => {
            const sectionCard = document.createElement('div');
            sectionCard.className = 'section-card';
            sectionCard.style.animationDelay = `${index * 0.08}s`;
            
            // 检查是否有三级目录
            const hasSubsections = section.subsections && section.subsections.length > 0;
            const subsectionsCount = hasSubsections ? section.subsections.length : 0;
            
            sectionCard.innerHTML = `
                <div class="section-number" style="color: ${chapter.color}">${section.id}</div>
                <h4 class="section-title">${section.title}</h4>
                ${hasSubsections ? `<span class="subsection-count">${subsectionsCount} 个子主题</span>` : ''}
                <div class="section-arrow">→</div>
            `;
            
            sectionCard.addEventListener('click', () => {
                if (hasSubsections) {
                    // 有三级目录，进入第三层
                    this.currentSection = section.id;
                    this.currentLevel = 2;
                    this.renderLevel2(section.id);
                    this.updateBreadcrumb();
                } else {
                    // 没有三级目录，直接跳转到视频页
                    window.location.href = `player.html?chapter=${section.id}`;
                }
            });
            
            sectionsContainer.appendChild(sectionCard);
        });
        
        this.container.appendChild(sectionsContainer);
    }

    // 渲染第三层 - 三级目录详情
    renderLevel2(sectionId) {
        const chapter = knowledgeGraphData.chapters.find(ch => ch.id === this.currentChapter);
        if (!chapter) return;
        
        const section = chapter.sections.find(s => s.id === sectionId);
        if (!section || !section.subsections) return;
        
        this.container.innerHTML = '';
        this.container.className = 'knowledge-graph level-2';
        
        // 二级目录标题
        const header = document.createElement('div');
        header.className = 'section-header';
        header.innerHTML = `
            <div class="section-icon-large" style="background: ${chapter.color}">${chapter.icon}</div>
            <div class="section-info">
                <h2>${section.id}</h2>
                <p>${section.title}</p>
            </div>
        `;
        this.container.appendChild(header);
        
        // 三级目录列表
        const subsectionsContainer = document.createElement('div');
        subsectionsContainer.className = 'subsections-grid';
        
        section.subsections.forEach((subsection, index) => {
            const subsectionCard = document.createElement('a');
            subsectionCard.className = 'subsection-card';
            subsectionCard.href = `player.html?chapter=${section.id}&subsection=${subsection.id}`;
            subsectionCard.style.animationDelay = `${index * 0.08}s`;
            subsectionCard.innerHTML = `
                <div class="subsection-number" style="color: ${chapter.color}">${subsection.id}</div>
                <h4 class="subsection-title">${subsection.title}</h4>
                <div class="subsection-play">▶ 开始学习</div>
            `;
            
            subsectionsContainer.appendChild(subsectionCard);
        });
        
        this.container.appendChild(subsectionsContainer);
    }
}

// 初始化知识图谱
document.addEventListener('DOMContentLoaded', () => {
    const graph = new KnowledgeGraph('knowledge-graph');
});
