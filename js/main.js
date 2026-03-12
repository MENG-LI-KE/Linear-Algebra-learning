// 章节数据（包含三级目录）
const chaptersData = [
    { id: '1-1', title: '1.1 排列和逆序', keywords: ['排列', '逆序', '逆序数'] },
    { id: '1-2', title: '1.2 n 阶行列式', keywords: ['n阶', '行列式'] },
    { id: '1-3', title: '1.3 行列式的基本性质', keywords: ['行列式', '性质'] },
    { id: '1-4', title: '1.4 行列式按行 (列) 展开定理及拉普拉斯定理', keywords: ['行列式展开', '拉普拉斯', '余子式', '代数余子式'] },
    { id: '1-5', title: '1.5 克拉默法则', keywords: ['克拉默', '法则', '方程组'] },
    { id: '2-1', title: '2.1 矩阵的概念', keywords: ['矩阵', '概念'] },
    { id: '2-2', title: '2.2 矩阵的运算', keywords: ['矩阵', '加法', '乘法', '转置'] },
    { id: '2-3', title: '2.3 分块矩阵', keywords: ['分块矩阵', '分块'] },
    { id: '2-4', title: '2.4 方阵的行列式、逆矩阵', keywords: ['方阵', '行列式', '逆矩阵', '可逆'] },
    { id: '2-5', title: '2.5 初等变换与初等矩阵', keywords: ['初等变换', '初等矩阵'], hasSubsections: true },
    { id: '2-6', title: '2.6 矩阵的秩', keywords: ['矩阵秩', '秩'] },
    { id: '3-1', title: '3.1 向量的概念及运算性质', keywords: ['向量', '概念', '运算'] },
    { id: '3-2', title: '3.2 向量组的线性相关性', keywords: ['向量', '线性相关', '线性无关'] },
    { id: '3-3', title: '3.3 向量组线性相关性的判别定理', keywords: ['向量', '线性相关', '判别'] },
    { id: '3-4', title: '3.4 向量组的秩与极大无关组', keywords: ['向量秩', '极大无关组'] },
    { id: '3-5', title: '3.5 向量空间的基本概念', keywords: ['向量空间', '子空间'] },
    { id: '4-1', title: '4.1 线性方程组的基本概念', keywords: ['方程组', '概念'] },
    { id: '4-2', title: '4.2 解线性方程组', keywords: ['方程组', '求解'] },
    { id: '4-3', title: '4.3 齐次线性方程组解的结构', keywords: ['齐次方程组', '解结构', '基础解系'] },
    { id: '4-4', title: '4.4 非齐次线性方程组解的结构', keywords: ['非齐次方程组', '解结构'] },
    { id: '5-1', title: '5.1 向量的内积', keywords: ['内积', '点积'] },
    { id: '5-2', title: '5.2 方阵的特征值与特征向量', keywords: ['特征值', '特征向量'] },
    { id: '5-3', title: '5.3 相似矩阵', keywords: ['相似', '相似矩阵'] },
    { id: '5-4', title: '5.4 实对称矩阵的相似对角化', keywords: ['对称矩阵', '对角化'] },
    { id: '5-5', title: '5.5 二次型及其标准形', keywords: ['二次型', '标准形'] },
    { id: '5-6', title: '5.6 正定二次型', keywords: ['正定', '二次型'] }
];

// 三级目录数据
const subsectionsData = [
    {
        id: '1-3-1',
        parentId: '1-3',
        title: '1.3.1 行列式的数乘',
        keywords: ['行列式', '数乘', '数乘行列式', '性质', '缩放', '体积'],
        videoType: 'local',
        videoPath: 'videos/1/1.3/1.3.1',
        description: '数乘行列式，是用常数 k 乘以行列式的某一行或某一列，结果等于原行列式乘以 k。几何上，它对应 n 维平行多面体某一条棱的长度缩放 k 倍，其有向体积（面积）也随之缩放 k 倍；若对整个矩阵数乘 k，则所有维度缩放，体积变为原来的 kⁿ 倍。'
    },
    {
        id: '1-3-2',
        parentId: '1-3',
        title: '1.3.2 行列式的倍加变换与混合积',
        keywords: ['倍加变换', '混合积', '行列式', '平行六面体', '切变', '有向体积'],
        videoType: 'local',
        videoPath: 'videos/1/1.3/1.3.2',
        description: '三维行列式的本质是行向量的混合积，对应它们张成的平行六面体的有向体积。倍加变换（如将某行的 k 倍加到另一行）在几何上是对平行六面体做切变，仅改变形状与夹角，不改变底面积和高，因此行列式值（有向体积）保持不变，是行列式化简的核心依据。'
    },
    {
        id: '1-4-1',
        parentId: '1-4',
        title: '1.4.1 行列式的展开的可视化',
        keywords: ['行列式展开', '可视化', '代数余子式', '降阶', '有向体积', '展开定理'],
        videoType: 'local',
        videoPath: 'videos/1/1.4/1.4.1',
        description: '行列式展开是按某一行或一列，将元素与对应代数余子式相乘再求和，把n阶行列式降阶计算。几何上，是把n维有向体积分解为低维体积的加权组合，实现降阶求解，是计算行列式、关联秩与线性相关性的核心方法。'
    },
    {
        id: '1-5-1',
        parentId: '1-5',
        title: '1.5.1 克拉默法则的可视化',
        keywords: ['克拉默法则', '可视化', '行列式', '线性方程组', '有向体积', '体积比'],
        videoType: 'local',
        videoPath: 'videos/1/1.5/1.5.1',
        description: '克拉默法则是用行列式求解n阶线性方程组的方法：当系数矩阵的行列式D≠0时，方程组有唯一解，x_i = D_i/D，D_i是将第i列换为常数项列的行列式。几何上，它通过有向体积的比值直接给出解的分量，把解的求解转化为体积比例运算，直观体现线性代数的几何本质。'
    },
    {
        id: '2-2-1',
        parentId: '2-2',
        title: '2.2.1 矩阵乘法可视化',
        keywords: ['矩阵乘法', '可视化', '线性变换', '复合', '旋转', '伸缩', '剪切'],
        videoType: 'local',
        videoPath: 'videos/2/2.2/2.2.1',
        description: '矩阵乘法本质是线性变换的复合，几何上表示对向量空间依次施加旋转、伸缩、剪切等线性变换，最终结果等价于一次总变换。左乘矩阵代表变换顺序，先执行右侧矩阵变换，再执行左侧，因变换顺序不可互换，故矩阵乘法不满足交换律，是线性空间变换叠加的核心运算。'
    },
    {
        id: '4-2-1',
        parentId: '4-2',
        title: '4.2.1 线性方程组解的可视化',
        keywords: ['线性方程组', '解的可视化', '超平面', '交点', '列空间', '零空间'],
        videoType: 'local',
        videoPath: 'videos/4/4.2/4.2.1',
        description: '线性方程组 Ax=b 的解，几何上是方程对应超平面的公共交点：唯一解即超平面交于一点；无穷多解是交于直线、平面等；无解则无公共交点。从线性空间看，解存在当且仅当 b 落在 A 的列空间内，其通解为一个特解加上对应齐次方程组的零空间。'
    },
    { 
        id: '2-5-1', 
        parentId: '2-5',
        title: '2.5.1 初等行变换的几何意义', 
        keywords: ['初等行变换', '几何意义', '行变换', '保维', '保秩', '线性变换'],
        videoType: 'local',
        videoPath: 'videos/2/2.5/2.5.1',
        description: '初等行变换包含交换两行、某行非零倍乘、行倍加三种操作。从几何上看，它是对矩阵行向量构成的行空间做保维、保秩的线性变换，不改变行空间的维数与矩阵的秩，也不改变对应线性方程组的解。本质是在不改动解空间的前提下，对行向量做平移、缩放与交换，便于化简求解。'
    },
    {
        id: '3-2-1',
        parentId: '3-2',
        title: '3.2.1 向量组的线性相关的可视化',
        keywords: ['线性相关', '可视化', '向量组', '维度坍缩', '共面', '共线'],
        videoType: 'local',
        videoPath: 'videos/3/3.2/3.2.1',
        description: '线性相关的几何本质是向量组维度坍缩：三维中，若三个向量线性相关，则它们共面，张成的平行六面体体积为0（对应行列式为0），空间维度从3坍缩为2；二维中则共线，面积为0。这表明存在冗余向量，无法张成满维度空间，而线性无关则恰好张成满维度。'
    }
];

// 主程序逻辑
document.addEventListener('DOMContentLoaded', () => {
    initSidebar();
    initSearch();
    initSmoothScroll();
});

// 侧边栏功能
function initSidebar() {
    const chapterItems = document.querySelectorAll('.chapter-item');
    
    chapterItems.forEach(item => {
        const chapterTitle = item.querySelector('.chapter-title');
        
        if (item === chapterItems[0]) {
            item.classList.add('active');
        }
        
        chapterTitle.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            chapterItems.forEach(ch => {
                ch.classList.remove('active');
            });
            
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// 搜索功能
function initSearch() {
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.querySelector('.search-btn');
    
    // 搜索按钮点击事件
    searchBtn.addEventListener('click', () => {
        performSearch(searchInput.value);
    });
    
    // 回车键搜索
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch(searchInput.value);
        }
    });
    
    // 实时搜索建议
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            if (e.target.value.length > 0) {
                showSearchSuggestions(e.target.value);
            } else {
                hideSearchSuggestions();
            }
        }, 200);
    });
    
    // 点击外部关闭搜索建议
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            hideSearchSuggestions();
        }
    });
}

// 执行搜索
function performSearch(query) {
    if (!query.trim()) return;
    
    const results = searchChapters(query);
    
    if (results.length === 1) {
        // 只有一个结果，直接跳转
        window.location.href = `player.html?chapter=${results[0].id}`;
    } else if (results.length > 1) {
        // 多个结果，显示建议
        showSearchResults(results, query);
    } else {
        showNotification('未找到匹配的章节');
    }
}

// 搜索章节（包含三级目录）
function searchChapters(query) {
    const lowerQuery = query.toLowerCase().trim();
    const results = [];
    
    // 搜索二级目录
    chaptersData.forEach(chapter => {
        // 匹配标题
        if (chapter.title.toLowerCase().includes(lowerQuery)) {
            results.push(chapter);
        }
        // 匹配关键词
        else if (chapter.keywords.some(keyword => 
            keyword.toLowerCase().includes(lowerQuery)
        )) {
            results.push(chapter);
        }
    });
    
    // 搜索三级目录
    subsectionsData.forEach(subsection => {
        // 匹配标题
        if (subsection.title.toLowerCase().includes(lowerQuery)) {
            results.push({
                id: subsection.parentId,
                subsectionId: subsection.id,
                title: subsection.title,
                isSubsection: true
            });
        }
        // 匹配关键词
        else if (subsection.keywords.some(keyword => 
            keyword.toLowerCase().includes(lowerQuery)
        )) {
            results.push({
                id: subsection.parentId,
                subsectionId: subsection.id,
                title: subsection.title,
                isSubsection: true
            });
        }
    });
    
    return results;
}

// 显示搜索建议下拉框
function showSearchSuggestions(query) {
    const results = searchChapters(query);
    
    if (results.length === 0) {
        hideSearchSuggestions();
        return;
    }
    
    showSearchResults(results, query);
}

// 显示搜索结果
function showSearchResults(results, query) {
    hideSearchSuggestions();
    
    const searchContainer = document.querySelector('.search-container');
    
    const dropdown = document.createElement('div');
    dropdown.className = 'search-dropdown';
    dropdown.innerHTML = `
        <div class="search-results">
            ${results.map(result => {
                const href = result.isSubsection 
                    ? `player.html?chapter=${result.id}&subsection=${result.subsectionId}`
                    : `player.html?chapter=${result.id}`;
                const typeLabel = result.isSubsection ? '<span class="result-type">子主题</span>' : '';
                return `
                <a href="${href}" class="search-result-item">
                    <span class="result-title">${highlightMatch(result.title, query)}</span>
                    ${typeLabel}
                    <span class="result-arrow">→</span>
                </a>
            `}).join('')}
        </div>
    `;
    
    searchContainer.appendChild(dropdown);
    
    // 添加样式
    if (!document.getElementById('search-dropdown-styles')) {
        const styles = document.createElement('style');
        styles.id = 'search-dropdown-styles';
        styles.textContent = `
            .search-dropdown {
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                margin-top: 10px;
                background: rgba(255, 255, 255, 0.98);
                backdrop-filter: blur(10px);
                border-radius: 16px;
                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
                overflow: hidden;
                z-index: 1000;
                animation: dropdownSlide 0.2s ease;
            }
            
            @keyframes dropdownSlide {
                from {
                    opacity: 0;
                    transform: translateY(-10px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .search-results {
                max-height: 320px;
                overflow-y: auto;
            }
            
            .search-result-item {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 14px 20px;
                color: var(--text-dark);
                text-decoration: none;
                transition: all 0.2s ease;
                border-bottom: 1px solid rgba(0, 0, 0, 0.05);
            }
            
            .search-result-item:last-child {
                border-bottom: none;
            }
            
            .search-result-item:hover {
                background: rgba(102, 126, 234, 0.08);
                padding-left: 25px;
            }
            
            .result-title {
                font-size: 0.95rem;
            }
            
            .result-title .highlight {
                color: var(--primary-color);
                font-weight: 600;
            }
            
            .result-arrow {
                color: var(--primary-color);
                font-size: 1.2rem;
                opacity: 0;
                transition: opacity 0.2s ease;
            }
            
            .search-result-item:hover .result-arrow {
                opacity: 1;
            }
            
            .search-results::-webkit-scrollbar {
                width: 6px;
            }
            
            .search-results::-webkit-scrollbar-track {
                background: transparent;
            }
            
            .search-results::-webkit-scrollbar-thumb {
                background: rgba(102, 126, 234, 0.3);
                border-radius: 3px;
            }
        `;
        document.head.appendChild(styles);
    }
}

// 高亮匹配文字
function highlightMatch(text, query) {
    const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
    return text.replace(regex, '<span class="highlight">$1</span>');
}

// 转义正则特殊字符
function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// 隐藏搜索建议
function hideSearchSuggestions() {
    const dropdown = document.querySelector('.search-dropdown');
    if (dropdown) {
        dropdown.remove();
    }
}

// 平滑滚动
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// 显示通知
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        font-size: 14px;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// 添加动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
