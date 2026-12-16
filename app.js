const main = document.querySelector('#main');
const asset = name => 'assets/' + name + '.webp' + (/^(home|suyun|song)-/.test(name) ? '?v=lights3' : name==='maple-p15' ? '?v=2' : /^(mist|olive|silk|cafe|bloom)-plan/.test(name) ? '?v=cad1' : '');
const number = n => String(n).padStart(2, '0');
const projectNames = {home:'小型居住空间设计', suyun:'别墅居住空间设计', song:'宋式餐厅空间设计'};
const groups = {
  residential: {title:'居住空间设计', en:'Residential Design', ids:['maple','mist','olive','home','suyun'], back:'#top'},
  commercial: {title:'商业空间设计', en:'Commercial Design', ids:['han','cafe','bloom','song'], back:'#top'},
  posters: {title:'海报设计', en:'Poster Design', ids:['butterfly','pagoda','papercut','manor','jasmine','feast','eaves','field'], back:'#top'},
  graphic: {title:'平面设计', en:'Graphic Design', ids:['manor','graphic','field'], back:'#contents'},
  research: {title:'空间研究与图纸', en:'Studies & Drawings', ids:['mirror','heal','drawing'], back:'#contents'}
};
const projectTitle = project => projectNames[project.id] || project.title;
function heading(en, title) {
  return '<p class="eyebrow">'+en+'</p><h1>'+title+'</h1>';
}
function cover(thanks = false) {
  return `<a class="sheet cover ${thanks ? 'thanks' : ''}" href="${thanks ? '#top' : '#contents'}" aria-label="${thanks ? '感谢观看，返回封面' : '作品集封面，打开目录'}"><div class="binding" aria-hidden="true"><i></i><i></i><i></i></div><div class="cover-meta"><span>Qu Mengna</span><span>Environmental Design.<br>Visual Communication.</span></div><div class="cover-title"><h1>${thanks ? '感谢观看' : '作品集'}</h1><p>居住空间 / 商业空间 / 平面设计</p><p class="english">Residential / Commercial / Graphic Design</p></div><span class="spark spark-one" aria-hidden="true">✧</span><span class="spark spark-two" aria-hidden="true">✧</span><p class="cover-word">${thanks ? 'Thank You' : 'Portfolio'}</p><span class="page-action">${thanks ? '返回封面' : '打开目录'} ↗</span></a>`;
}
function aboutCard() {
  return `<section class="sheet about-card" aria-label="关于屈梦娜">
    <div class="ornament">
      <p class="eyebrow">ABOUT ME / 2026</p>
      <div class="about-layout">
        <div><h2>关于我</h2><h3>屈梦娜</h3><p>环境艺术设计 · 本科在读</p>
          <p>从居住与商业空间，到图文版式。<br>关注功能、材料与阅读的节奏，<br>让设计回应具体的使用需求。</p>
          <p class="small"><span>AutoCAD / 3ds Max</span><span>SketchUp / D5</span><span>Photoshop / Illustrator</span></p>
        </div>
        <figure><span class="script">About Me</span><img src="${asset('portrait')}" alt="屈梦娜简历照片"></figure>
      </div>
      <div class="cv-choices">
        <a href="#about">室内设计简历 <span aria-hidden="true">↗</span></a>
        <a href="#about/graphic">平面设计简历 <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </section>`;
}
function contentsCard() {
  return `<section class="sheet contents-card" id="contents">
    <p class="script">Contents</p><h2>目录</h2>
    <div class="contents-links" role="navigation" aria-label="作品集目录" tabindex="-1">
      <div class="toc-resume"><a href="#about"><span>01</span>个人简历<small>室内设计 ↗</small></a><a class="toc-graphic" href="#about/graphic" aria-label="平面设计简历">平面设计 ↗</a></div>
      <a href="#residential"><span>02</span>居住空间设计<small>Residential Design</small></a>
      <a href="#commercial"><span>03</span>商业空间设计<small>Commercial Design</small></a>
      <a href="#posters"><span>04</span>海报设计<small>Poster Design</small></a>
    </div>
    <div class="lace" aria-hidden="true"></div>
  </section>`;
}
function chapterCard(group, imageName, index, reverse = false) {
  const data = groups[group];
  return `<a class="sheet chapter ${reverse ? 'reverse' : ''}" href="#${group}"><div class="chapter-copy"><p class="eyebrow">PROJECT ${index}</p><h2>${data.title}</h2><p class="script">${data.en}</p><p class="small">${group === 'residential' ? '枫庭 / 雾屿两居室 / 栖青一居室 / 木晞 / 织月' : '汉服店 / 咖啡馆 / 花艺店 / 宋式餐厅'}</p><span class="page-action">打开项目分类 ↗</span></div><img src="${asset(imageName)}" alt="${data.title}作品预览" loading="lazy"></a>`;
}
const displayTitles = { song:'晋味宋坊 · 宋式餐厅',
  home: '木晞 · 小型住宅',
  suyun: '织月 · 别墅住宅'
};

function projectCard(project, index) {
  const [name, label] = project.albums[0].images[0];
  const poster = groupFor(project) === 'posters';
  const subtitle = poster ? project.type : project.title + ' · ' + project.type;
  return `<a class="sheet project-card${poster ? ' poster-card' : ''}" href="#project/${project.id}">
    <div class="project-card-copy"><p class="eyebrow">SELECTED WORK ${number(index+1)}</p>
      <h2>${displayTitles[project.id] || projectTitle(project)}</h2>
      <p class="script">${project.en}</p><p class="small">${subtitle}</p>
      <span class="page-action">${poster ? (project.id === 'field' ? '查看展板' : '查看海报') : '阅读设计内容'} ↗</span>
    </div>
    <img class="${poster ? 'board-preview' : ''}" src="${asset(project.preview || name)}" alt="${label}" loading="${index === 0 ? 'eager' : 'lazy'}" decoding="async">
  </a>`;
}
function posterChapter() {
  return `<a class="sheet chapter reverse poster-chapter" href="#posters" aria-label="海报设计，查看全部作品">
    <div class="chapter-copy"><p class="eyebrow">POSTER SERIES</p><h2>海报设计</h2>
      <p class="script">Poster Design</p><p class="small"><span>产品海报 / 文化插画</span><span>活动主视觉 / 考察展板</span></p>
      <div class="poster-pair">
        <img src="${asset('poster-pagoda-thumb')}" alt="应县木塔" loading="lazy">
        <img src="${asset('poster-papercut-thumb')}" alt="纸上生花" loading="lazy">
      </div>
      <span class="page-action">查看全部作品 ↗</span>
    </div>
    <img class="board-preview" src="${asset('poster-butterfly-card')}" width="900" height="1273" alt="花知晓灵感海报 · 蝶影花笺" loading="lazy">
  </a>`;
}
function renderHome() {
  main.innerHTML = cover() + contentsCard() + aboutCard() + chapterCard('residential','maple8','ONE') + chapterCard('commercial','silk0','TWO',true) + posterChapter() + cover(true);
}
function renderGroup(id) {
  const group = groups[id];
  const details = id === 'posters'
    ? '<a class="graphic-resume-link" href="#about/graphic">平面设计简历 ↗</a>'
    : '<p>点击卡片，阅读每一个项目的设计内容。</p>';
  main.innerHTML = `<a class="back" href="${group.back}">← 返回作品集</a>
    <div class="section-heading${id === 'posters' ? ' poster-heading' : ''}">
      <div>${heading(group.en,group.title)}</div>${details}
    </div>` + group.ids.map((key,i) => projectCard(projects.find(p => p.id === key),i)).join('');
}

function resumeTools(graphic) {
  return `<div class="cv-toolbar">
    <a class="back" href="#top">← 返回作品集</a>
    <div class="cv-switch" role="navigation" aria-label="切换简历">
      <a href="#about"${graphic ? '' : ' aria-current="page"'}>室内设计简历</a>
      <a href="#about/graphic"${graphic ? ' aria-current="page"' : ''}>平面设计简历</a>
    </div>
    ${graphic ? `<div class="cv-files" role="group" aria-label="下载平面设计简历">
      <a class="cv-download" href="assets/resume-graphic.pdf?v=1216b" download="屈梦娜-平面设计简历.pdf" aria-label="下载单页简历 PDF">单页 PDF ↓</a>
      <a class="cv-mobile-download" href="assets/resume-graphic-mobile.pdf" download="屈梦娜-平面设计简历与作品集.pdf" aria-label="下载简历与作品集 PDF，12 页，约 7 MB">含作品 PDF ↓</a>
    </div>` : ''}
  </div>`;
}

function graphicWork() {
  const thumbs = groups.posters.ids.map(id => {
    const item = projects.find(p => p.id === id);
    const href = id === 'manor' ? '#project/manor/posters' : '#project/' + id;
    return `<a href="${href}" aria-label="查看${item.title}" title="${item.title}">
      <img src="${asset('poster-'+id+'-thumb')}" alt="${item.title}" decoding="async">
    </a>`;
  }).join('');
  return `<section class="cv-section graphic-work">
    <div class="cv-work-title"><h2>平面设计作品</h2><a href="#posters">全部海报 ↗</a></div>
    <div class="cv-thumbs">${thumbs}</div>
    <h3><span><a href="#project/butterfly">蝶影花笺</a> / <a href="#project/jasmine">伯牙绝弦</a> / <a href="#project/feast">晋味家宴</a></span><small>产品海报 · 个人练习</small></h3>
    <p>用蓝蝶衬托粉色腮红，以茉莉花和水波呼应茶饮的清香。家宴海报以铜锅为中心，用暖光突出菜品，让蒸汽融入远山。</p>
    <h3><span><a href="#project/pagoda">应县木塔</a> / <a href="#project/papercut">纸上生花</a></span><small>文化海报 · 矢量插画</small></h3>
    <p>用 Illustrator 分层绘制檐口与斗拱，以朱红日轮衬出木塔轮廓。借鉴广灵染色剪纸，在凤羽与牡丹花瓣之间刻出透空纹样。</p>
    <h3><a href="#project/manor/posters">序幕庄园<span class="cv-role">剧本杀活动主视觉</span></a><small>A3 系列海报</small></h3>
    <p>以白兔送信为主视觉，将复古花纹延续到选本指南和花房海报。用三扇拱门并列展示剧本，方便玩家对照题材和参与人数。</p>
    <h3><span><a href="#project/eaves">檐下</a> / <a href="#project/field">晋韵琉璃·古建华章</a></span><small>展览海报与考察展板</small></h3>
    <p>摄影展海报以飞檐为主体，在上方留白处安排展名、日期和地点。考察展板将实景照片与手绘线稿并置，用局部标注拆解斗拱结构。</p>
  </section>`;
}

function graphicSkills() {
  return `<section class="cv-skills">
    <h2>专业能力</h2>
    <h3 lang="en">Adobe Photoshop</h3>
    <p>能完成抠图、图像合成和调色，统一不同素材的光影，制作活动海报和新媒体配图。</p>
    <h3>Adobe Illustrator（AI）</h3>
    <p>可绘制简单的矢量图形，调整文字间距和图形对齐方式，完成基础图文排版。</p>
    <h3>活动视觉延展</h3>
    <p>提取主视觉的配色和图形，延展到系列海报与活动指南，突出主题、时间和参与方式。</p>
    <h3>三维表现</h3>
    <p>使用 3ds Max、SketchUp 建模，在 D5 中调整材质、灯光和镜头，渲染室内效果图。</p>
  </section>`;
}

function renderAbout(graphic = false) {
  const title = graphic ? '平面设计简历' : '室内设计简历';
  const tags = graphic
    ? ['活动主视觉', '产品海报', '图文排版', '三维表现']
    : ['空间规划', '图纸深化', '三维表现', '视觉传达'];
  const campus = `<section class="cv-campus">
          <h2>校园经历</h2>
          <h3>室内设计社团　|　社长</h3>
          <p><b>技术讲座</b>　社团指导老师邀请本地设计老师开展技术讲座，我负责协调讲座安排，组织社员提问交流。</p>
          <p><b>项目研讨</b>　组织社员为指导老师提供的项目设计方案，比较不同布局与动线，讨论改进方法。</p>
        </section>`;
  main.innerHTML = `${resumeTools(graphic)}
    <section class="sheet resume${graphic ? ' cv-graphic' : ''}" aria-label="屈梦娜的${title}">
    <div class="cv-main">
      <header class="cv-intro">
        <h1 aria-label="${title}"><span lang="en">RESUME</span></h1>
        <div class="cv-info">
          ${graphic ? '<span>平面设计 · 线上实习</span><a href="#posters">平面作品集 ↗</a>' : '<span>室内设计 · 平面设计</span><a href="#top">作品集　qmn-nana.github.io ↗</a>'}
        </div>
        <div class="cv-tags"><b>核心标签</b>${tags.map(tag => `<span>${tag}</span>`).join('')}</div>
      </header>
      ${graphic ? graphicWork() : ''}
      <section class="cv-section">
        <h2>实习经历</h2>
        <h3><span>山西太有文化创意有限公司<span class="cv-role">设计师助理</span></span><small>在校期间实习 · 1 个月</small></h3>
        <ul>
          <li>在设计师指导下，使用 AutoCAD 绘制室内设计图纸。</li>
        </ul>
        <h3><span>浙江耀华规划建筑设计有限公司<wbr>大同分公司</span><small>2025.04 — 2025.06 · 3 个月</small></h3>
        <ul>
          ${graphic ? `<li>参与「<a href="#project/home">雅居</a>」约 89 ㎡ 现代简约三居室设计，根据测绘草图绘制家具布置、地面铺装及天花图，结合立面图推敲玄关和卧室的收纳布局。</li>` : `<li>参与「<a href="#project/home">雅居</a>」约 89 ㎡ 现代简约三居室设计，<br class="cv-break">连通客餐厅，在玄关设置换鞋凳与收纳柜。</li>
          <li>根据测绘草图绘制家具布置、地面铺装和天花图，<br class="cv-break">结合客餐厅、卧室及厨房立面推敲收纳布局。</li>`}
        </ul>
      </section>
      ${graphic ? '' : `<section class="cv-section">
        <h2>代表项目</h2>
        <h3><a href="#project/suyun">素韵<span class="cv-role">别墅室内设计</span> ↗</a></h3>
        <ul>
          <li>规划四层住宅，地下室设影音室与书房，一层安排会客与用餐，<br class="cv-break">二、三层布置卧室及家务区。</li>
          <li>绘制墙体定位、家具布置、顶面、铺装及强弱电图，<br class="cv-break">用立面索引关联室内立面图。</li>
        </ul>
        <h3><a href="#project/song">晋味宋坊<span class="cv-role">宋式餐饮空间</span> ↗</a><small>商业空间</small></h3>
        <ul>
          <li>沿主通道布置接待、等候、散座与包间，<br class="cv-break">用花窗和木格栅分隔卡座，保留相邻区域的采光。</li>
          <li>通过功能分区图和流线图说明顾客从进店到落座的路径，<br class="cv-break">绘制门头、就餐区及包间立面图。</li>
        </ul>
      </section>`}
      <div class="cv-study">
        <section>
          <h2>教育背景</h2>
          <h3>山西工程科技职业大学</h3>
          <p>环境艺术设计 · 本科在读<br>2025 — 2027（预计）</p>
          <h3>山西职业技术学院</h3>
          <p>建筑室内设计 · 专科<br>2022 — 2025</p>
        </section>
        <section><h2>专业证书</h2><h3>三级室内装饰设计师</h3></section>
      </div>
    </div>
    <div class="cv-rail">
      <div class="cv-id">
        <div><strong>屈梦娜</strong><p>求职意向<span>　/　</span><b>${graphic ? '平面设计实习生' : '室内设计师助理'}</b></p></div>
        ${graphic ? `<a class="cv-portrait-link" href="#posters" aria-label="查看全部平面作品">
          <img src="${asset('portrait')}" alt="屈梦娜简历照片" width="422" height="592"><span>查看作品 ↗</span>
        </a>` : `<img src="${asset('portrait')}" alt="屈梦娜简历照片">`}
      </div>
      <div class="cv-side">
        ${graphic ? graphicSkills() + campus : campus + `<section class="cv-skills">
          <h2>专业能力</h2>
          <h3>空间规划</h3>
          <p>结合户型、采光和使用需求划分功能区，推敲家具尺度、收纳位置与通行动线。</p>
          <h3>图纸深化</h3>
          <p>使用 AutoCAD 绘制平面、立面、天花及铺装图，核对尺寸标注与立面索引。</p>
          <h3>三维表现</h3>
          <p>使用 3ds Max、SketchUp 建模，在 D5 中调整材质、灯光和镜头，渲染室内效果图。</p>
          <h3>视觉传达</h3>
          <p>使用 Photoshop 处理效果图，编排项目展板、建筑考察图文与商业海报。</p>
        </section>`}
        ${graphic ?
          '<a class="resume-qr" href="#posters"><img src="assets/posters-qr.png" alt="平面作品集二维码" loading="lazy"><span>扫码查看平面作品集 ↗</span></a>' :
          '<a class="resume-qr" href="#contents"><img src="assets/portfolio-qr.png" alt="作品集二维码" loading="lazy"><span>扫码查看作品集 ↗</span></a>'}
      </div>
    </div>
  </section><section class="sheet philosophy"><p class="eyebrow">DESIGN UNDERSTANDING</p><h2>我的设计理解</h2><p>先理解人与空间的关系，再决定材料、光线和家具的位置。室内设计从使用需求开始，平面设计从信息顺序开始，我希望每一份方案都能清楚表达自己的思考。</p><a class="text-link" href="#contents">进入作品目录 ↗</a></section>`;
}
function groupFor(project) {
  return Object.keys(groups).find(id => groups[id].ids.includes(project.id));
}
let currentImages = [];

function photoButton([name, label], index, loading = 'eager') {
  return `<button class="image-button" type="button" data-photo="${index}" aria-label="放大查看${label}">
    <img src="${asset(name)}" alt="${label}" loading="${loading}" decoding="async">
  </button>`;
}

function albumCard(project, collection) {
  const [cover, ...more] = collection.images.slice(0, 3);
  const images = ([name]) => `<img src="${asset(name)}" alt="" loading="lazy" decoding="async">`;
  const extra = more.length ? `<span class="album-preview-extra">${more.map(images).join('')}</span>` : '';
  return `<a class="sheet detail-card album-card" href="#project/${project.id}/${collection.id}">
    <div class="album-card-heading"><h3>${collection.title}</h3><span class="image-count">${collection.images.length} 张</span></div>
    <span class="album-preview ${extra ? 'has-extra' : ''} ${collection.fit === 'contain' ? 'contain-images' : ''}">${images(cover)}${extra}</span>
    <span class="album-card-action">查看图集</span>
  </a>`;
}

function renderProject(project) {
  const group = groupFor(project);
  currentImages = project.albums[0].images;
  main.innerHTML = `<a class="back" href="#${group}">← 返回${groups[group].title}</a>
    <section class="sheet project-opening">
      <div>${heading(project.en, displayTitles[project.id] || projectTitle(project))}
        ${displayTitles[project.id] ? '<p class="small">' + project.title + ' · ' + projectTitle(project) + '</p>' :
          projectNames[project.id] ? '<h2>' + project.title + '</h2>' : ''}
        ${project.internship ? '<p class="small">' + project.internship + '</p>' : ''}
        <p>${project.summary}</p>
        ${project.document ? '<a class="text-link" download href="' + project.document + '">下载全套图纸 · A3 PDF ↗</a>' : ''}
        
        ${project.traced ? '<p class="small">CAD 由原图 PDF 提取，尺寸请复核。</p>' : ''}
        ${project.cad ? '<p><a class="text-link" download href="' + project.cad + '">下载 CAD 平面布置图 · DXF' + (project.cad.includes('.zip') ? '（ZIP）' : '') + ' ↗</a></p>' : ''}
        ${project.note ? '<p class="small">' + project.note + '</p>' : ''}
      </div>
      ${photoButton(currentImages[0], 0)}
    </section>
    <h2 class="albums-heading">项目图集</h2>
    <div class="detail-grid album-grid">${project.albums.map(collection => albumCard(project, collection)).join('')}</div>
    <a class="back bottom-back" href="#${group}">← 返回${groups[group].title}</a>`;
}

function renderAlbum(project, collection) {
  currentImages = collection.images;
  const back = `<a class="back" href="#project/${project.id}">← 返回${project.title}</a>`;
  main.innerHTML = `${back}
    <div class="album-heading">
      <p class="album-project">${project.title}</p>
      <h1>${collection.title}</h1>
      <p class="image-count">${currentImages.length} 张</p>
    </div>
    <div class="detail-grid album-images ${currentImages.length === 1 ? 'single-image' : ''}">
      ${currentImages.map((photo, index) => `<figure class="sheet detail-card">
        ${photoButton(photo, index, index < 2 ? 'eager' : 'lazy')}
        <figcaption>${photo[1]}</figcaption>
      </figure>`).join('')}
    </div>
    <div class="bottom-back">${back}</div>`;
}

const navigation = document.querySelector('.site-header nav');
const mainLinks = navigation.innerHTML;
function renderNavigation(page, project) {
  const group = project ? groupFor(project) : page === 'interior' ? 'residential' : ['boards','board'].includes(page) ? 'posters' : page;
  const scoped = ['residential', 'commercial', 'posters'].includes(group);
  navigation.classList.toggle('project-links', scoped);
  navigation.classList.toggle('poster-links', group === 'posters');
  navigation.setAttribute('aria-label', scoped ? groups[group].title + '项目' : '主导航');
  if (!scoped) {
    navigation.innerHTML = mainLinks;
    return;
  }
  navigation.innerHTML = '<a href="#contents">目录</a>' + groups[group].ids.map(id => {
    const item = projects.find(entry => entry.id === id);
    const title = displayTitles[id] || item.title;
    const label = id === 'field' ? '考察展板' : title.split(' · ')[0];
    const current = project && project.id === id ? ' aria-current="page"' : '';
    return `<a href="#project/${id}" title="${title}"${current}>${label}</a>`;
  }).join('');
}

function renderRoute() {
  const [page, id, albumId] = location.hash.slice(1).split('/');
  const project = page === 'project' && projects.find(item => item.id === id);
  renderNavigation(page, project);
  syncBar();
  const collection = project && project.albums.find(item => item.id === albumId);
  if (viewer.open) viewer.close();
  currentImages = [];
  if (project && groupFor(project) === 'posters' && project.albums.length === 1 && project.albums[0].images.length === 1) {
    currentImages = project.albums[0].images;
    main.innerHTML = `<a class="back" href="#posters">← 返回海报设计</a>
      <section class="sheet full-board" aria-label="${project.title}">${photoButton(currentImages[0], 0)}</section>`;
  } else if (collection) renderAlbum(project, collection);
  else if (project) renderProject(project);
  else if (page === 'boards' || page === 'board') renderGroup('posters');
  else if (Object.prototype.hasOwnProperty.call(groups, page)) renderGroup(page);
  else if (page === 'interior') renderGroup('residential');
  else if (page === 'about') renderAbout(id === 'graphic');
  else renderHome();
  const title = main.querySelector('h1, .full-board');
  document.title = (title.getAttribute('aria-label') || title.textContent) + ' · 屈梦娜';
  window.scrollTo({top: 0, behavior: 'instant'});
  if (page === 'contents' || page === 'works') {
    document.getElementById('contents').scrollIntoView({behavior: 'instant'});
  }
  if (project || page === 'about') {
    title.tabIndex = -1;
    title.focus({preventScroll: true});
  }
}
const viewer = document.querySelector('#viewer');
const fullImage = document.querySelector('#full-image');
const caption = document.querySelector('#viewer-caption');
const prev = document.querySelector('#prev');
const next = document.querySelector('#next');
const zoom = document.querySelector('#zoom');
const imageFrame = fullImage.parentElement;
let photoIndex = 0;
function setZoom(expanded) {
  imageFrame.classList.toggle('zoomed', expanded);
  zoom.setAttribute('aria-pressed', String(expanded));
  zoom.textContent = expanded ? '适应窗口' : '放大';
  imageFrame.scrollTo(0, 0);
}
function showPhoto(index) {
  const photo = currentImages[index];
  if (!photo) return;
  photoIndex = index;
  const [name, label] = photo;
  fullImage.src = asset(name);
  fullImage.alt = label;
  caption.textContent = `${number(index+1)} / ${number(currentImages.length)} · ${label}`;
  prev.hidden = next.hidden = currentImages.length === 1;
  prev.disabled = index === 0;
  next.disabled = index === currentImages.length - 1;
  setZoom(false);
}
main.addEventListener('click', event => {
  const button = event.target.closest('[data-photo]');
  if (!button) return;
  showPhoto(Number(button.dataset.photo));
  viewer.showModal();
});
document.querySelector('#close').addEventListener('click',() => viewer.close());
prev.addEventListener('click',() => showPhoto(photoIndex-1));
next.addEventListener('click',() => showPhoto(photoIndex+1));
zoom.addEventListener('click', () => setZoom(zoom.getAttribute('aria-pressed') !== 'true'));
viewer.addEventListener('click',event => { if(event.target === viewer) viewer.close(); });
viewer.addEventListener('keydown',event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showPhoto(photoIndex + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
const bar = document.querySelector('.nav-bar');
const up = document.querySelector('#to-top');
function syncBar() {
  document.documentElement.style.setProperty('--nav-height',bar.offsetHeight+'px');
}
function syncUp(){up.hidden = window.scrollY < 100}
if(window.ResizeObserver)new ResizeObserver(syncBar).observe(bar);
else window.addEventListener('resize',syncBar);
window.addEventListener('scroll',syncUp,{passive:true});
up.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
bar.addEventListener('click',e=>{
  const link=e.target.closest('a');
  if(link && link.hash===location.hash && !e.ctrlKey && !e.metaKey && !e.shiftKey){
    e.preventDefault();
    renderRoute();
  }
});
window.addEventListener('hashchange',renderRoute);
renderRoute();


(() => {
  const intro=document.querySelector('#hello'), guide=document.querySelector('#guide');
  const hero=intro.querySelector('.nana');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  // The small wave is bundled with the page. Other poses can arrive independently.
  function loadSheet(name, loaded){
    const img=new Image();
    img.onload=async()=>{
      if(img.decode){
        try { await img.decode() } catch { return }
      }
      if(img.naturalWidth)loaded();
    };
    img.src='assets/'+name+'.webp';
  }
  let jumpReady=false, posesReady=false, waveReady=false;
  loadSheet('nana-poses',()=>{
    posesReady=true;
    document.documentElement.classList.add('poses-ready');
  });
  loadSheet('nana',()=>document.documentElement.classList.add('nana-ready'));
  if(!reduced.matches){
    loadSheet('nana-waving',()=>{waveReady=true});
    loadSheet('nana-jumping',()=>{jumpReady=true});
  }
  const hints={
    '#contents':['点击打开目录','point'],
    '#about':['点击查看简历','lean'],
    '#residential':['点击看住宅设计','read'],
    '#commercial':['点击看商业空间','point'],
    '#posters':['点击看海报','lens'],
    '#top':['点击回到封面','wave']
  };
  let observer,first,ready=false;
  const poses=['lean','point','read','lens','wave','jump'];
  function sync(){
    if(!ready || intro.open)return;
    observer?.disconnect();
    main.querySelectorAll('.escort').forEach(n=>n.remove());
    const cards=[...main.querySelectorAll(':scope > .sheet,:scope > .detail-grid')];
    first=null;
    if(window.IntersectionObserver)observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        const card=entry.target,slot=card.previousElementSibling;
        if(!slot?.matches('.escort'))continue;
        if(!entry.isIntersecting){slot.classList.remove('arrived');continue}
        if(slot.classList.contains('arrived'))continue;
        slot.classList.add('arrived');
        if(reduced.matches || !card.animate)continue;
        const sign=entry.boundingClientRect.top<0?-1:1;
        if(slot===first?.closest('.escort')&&intro.returnValue==='land'){intro.returnValue='';continue}
        slot.querySelector('a').animate([{opacity:0,transform:'translateY('+sign*15+'px)'},{opacity:1,transform:'translateY(0)'}],{duration:430,easing:'ease-out'});
        slot.querySelector('span').animate([{opacity:0,transform:'scale(.8)'},{opacity:1,transform:'scale(1)'}],{duration:290,delay:210,fill:'backwards'});
        card.animate([{opacity:.62,translate:'0 '+sign*10+'px'},{opacity:1,translate:'0 0'}],{duration:450,easing:'ease-out'});
      }
    },{rootMargin:'-6% 0px -3% 0px'});
    cards.forEach((card,i)=>{
      let link=card.getAttribute('href')||'#contents';
      let [text,pose]=hints[link]||['浏览作品目录','lean'];
      let target=null;
      if(card.matches('.about-card')){text='点选简历，了解我的经历';pose='lean';link='#about';target=card.querySelector('.cv-choices')}
      if(card.id==='contents'){
        text='点选目录，看看你感兴趣的内容';
        pose='read';
        target=card.querySelector('.contents-links');
      }
      if(card.matches('.project-card')){
        const title=card.querySelector('h2').textContent.split(' · ')[0];
        text=card.matches('.poster-card') ? (card.hash==='#project/field' ? '查看考察展板' : '看「'+title+'」') : '点击看「'+title+'」';pose=poses[i%poses.length];
      }
      if(card.matches('.resume')){text='点击看设计理念';pose='lean';target=main.querySelector('.philosophy')}
      if(card.matches('.cv-graphic')){text='点击看全部海报';pose='lens';target=null;link='#posters'}
      if(card.matches('.philosophy')){text='点击打开目录';pose='read'}
      if(card.matches('.project-opening')){text='点击浏览图集';pose='point';target=main.querySelector('.album-grid')}
      if(card.matches('.album-grid')){text='点击看第一组图';pose='read';link=card.querySelector('a').hash}
      if(card.matches('.album-images,.full-board')){text='点击放大图片';pose='lens';target=card.querySelector('[data-photo]')}
      const slot=document.createElement('div'),a=guide.cloneNode(true);
      slot.className='escort';a.removeAttribute('id');a.hidden=false;a.className='host '+pose;
      a.href=link;a.setAttribute('aria-label',text);const bubble=a.querySelector('span');
      bubble.textContent=text;
      const icon=document.createElement('i');
      icon.setAttribute('aria-hidden','true');
      icon.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
      icon.style.setProperty('--angle',link==='#top'?'-90deg':target?.matches('button')?'-45deg':target?'90deg':'0deg');
      bubble.append(icon);
      if(target)a.onclick=e=>{
        const isContents=card.id==='contents';
        if(isContents&&(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey))return;
        e.preventDefault();
        if(target.matches('button'))return target.click();
        if(isContents)target.focus({preventScroll:true});
        if(target.matches('.cv-choices'))target.querySelector('a').focus({preventScroll:true});
        target.scrollIntoView({block:isContents || target.matches('.cv-choices')?'center':'start',behavior:reduced.matches?'instant':'smooth'});
      };
      slot.append(a);card.before(slot);observer?.observe(card);
      if(!i)first=a.querySelector('.nana');
    });
    if(['#contents','#works'].includes(location.hash))document.getElementById('contents')?.scrollIntoView({behavior:'instant'});
  }
  // Count only foreground time. A background tab must not use up the greeting.
  let pending=true, elapsed=0, lastTick=null, raf=0, peek=null;
  let phase='', frame=-1, sheet='', entryTime=0, waveTime=0;
  const jumpDuration=700, waveDuration=780;
  function draw(name,index){
    if(sheet!==name){
      sheet=name;
      hero.style.backgroundImage=name==='compact'?'var(--nana-wave)':'url(assets/nana-'+name+'.webp)';
    }
    if(frame!==index){
      frame=index;
      hero.style.backgroundPosition=(25*index)+'% 0';
    }
  }
  function step(now){
    if(!intro.hasAttribute('open') || document.hidden)return;
    if(lastTick!==null)elapsed+=Math.min(100,Math.max(0,now-lastTick));
    lastTick=now;
    if(elapsed>=2980){finish(false);return}

    // Give cached artwork a few frames to decode without waiting on the network.
    if(!phase && elapsed>=90){
      if(posesReady){
        phase='peek';
        peek=document.createElement('div');
        peek.className='peek';
        hero.before(peek);
      } else phase='enter';
    }
    if(phase==='peek' && elapsed>=700){
      peek.remove(); peek=null;
      phase='enter';
    }
    if(phase==='enter'){
      phase=jumpReady?'jump':'wave';
      entryTime=elapsed;
      waveTime=elapsed+(jumpReady?jumpDuration:0);
      hero.style.visibility='';
      hero.animate?.([
        {transform:'translateY(18px) scale(.78)',opacity:0},
        {transform:'translateY(-12px) scale(1.04)',opacity:1,offset:.42},
        {transform:'translateY(3px) scale(.98)',offset:.78},
        {transform:'none'}
      ],{duration:690,easing:'ease-out'});
    }
    if(phase==='jump'){
      const age=elapsed-entryTime;
      if(age<jumpDuration)draw('jumping',Math.floor(age*5/jumpDuration));
      else phase='wave';
    }
    if(phase==='wave'){
      const age=(elapsed-waveTime)%waveDuration;
      // The fifth slot in both wave strips is empty.
      const index=age<150?0:age<320?1:age<500?2:3;
      draw(waveReady?'waving':'compact',elapsed>2890?0:index);
    }
    raf=requestAnimationFrame(step);
  }
  function finish(skip){
    if(ready)return;
    pending=false;
    cancelAnimationFrame(raf);
    peek?.remove();peek=null;
    hero.getAnimations?.().forEach(a=>a.cancel());
    const from=intro.hasAttribute('open') && hero.getBoundingClientRect();
    if(intro.hasAttribute('open')){
      const result=skip?'skip':'land';
      if(typeof intro.close==='function')intro.close(result);
      else {intro.removeAttribute('open');intro.returnValue=result}
    }
    hero.style.visibility='';
    ready=true;
    sync();
    if(skip || !from || reduced.matches || !first || !hero.animate)return;
    const to=first.getBoundingClientRect();
    if(to.bottom<=bar.offsetHeight || to.top>=innerHeight || !from.width)return;
    const ghost=hero.cloneNode(true);
    ghost.setAttribute('aria-hidden','true');
    ghost.style.cssText+=';position:fixed;pointer-events:none;z-index:18;margin:0;left:'+from.x+'px;top:'+from.y+'px;width:'+from.width+'px';
    document.body.append(ghost);
    const flight=ghost.animate([{transform:'none',opacity:1},{opacity:1,offset:.74},{opacity:0,transform:'translate('+(to.x+to.width/2-from.x-from.width/2)+'px,'+(to.y+to.height/2-from.y-from.height/2)+'px) scale('+to.width/from.width+')'}],{duration:700,easing:'cubic-bezier(.45,0,.17,1)'});
    const reveal=first.parentNode.animate([{opacity:0},{opacity:1}],{delay:540,duration:160,fill:'backwards'});
    function land(){
      ghost.remove();reveal.cancel();
      window.removeEventListener('scroll',land);
      window.removeEventListener('hashchange',land);
    }
    flight.onfinish=land;
    window.addEventListener('scroll',land,{once:true});
    window.addEventListener('hashchange',land,{once:true});
  }
  function startIntro(){
    if(!pending)return;
    if(reduced.matches){finish(true);return}
    if(document.hidden)return;
    pending=false;
    hero.style.visibility='hidden';
    if(typeof intro.showModal==='function')intro.showModal();
    else intro.setAttribute('open','');
    raf=requestAnimationFrame(step);
  }
  function visibility(){
    if(pending){startIntro();return}
    if(!intro.hasAttribute('open'))return;
    cancelAnimationFrame(raf);
    lastTick=null;
    for(const a of intro.getAnimations?.({subtree:true}) || []){
      if(document.hidden)a.pause();
      else if(a.playState==='paused')a.play();
    }
    if(!document.hidden)raf=requestAnimationFrame(step);
  }
  intro.oncancel=e=>{e.preventDefault();finish(true)};
  intro.addEventListener('close',()=>finish(true));
  if(!intro.showModal)document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && intro.hasAttribute('open'))finish(true);
  });
  document.querySelector('#skip-intro').onclick=()=>finish(true);
  new MutationObserver(()=>{if(ready&&!intro.hasAttribute('open')&&!main.querySelector('.escort'))sync()}).observe(main,{childList:true});
  window.addEventListener('hashchange',()=>finish(true));
  document.addEventListener('visibilitychange',visibility);
  reduced.addEventListener?.('change',()=>{if(reduced.matches)finish(true)});
  startIntro();
})();




