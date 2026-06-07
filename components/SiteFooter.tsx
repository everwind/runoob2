const footerGroups = [
  {
    title: '在线实例',
    links: ['HTML 实例', 'CSS 实例', 'JavaScript 实例', 'Ajax 实例', 'jQuery 实例']
  },
  {
    title: '字符集&工具',
    links: ['HTML 字符集设置', 'HTML ASCII 字符集', 'JSON 格式化工具', '随机数生成器']
  },
  {
    title: '站点信息',
    links: ['意见反馈', '免责声明', '关于我们', '文章归档']
  }
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        {footerGroups.map((group) => (
          <section key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.links.map((link) => (
                <li key={link}>· {link}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="copyright">Copyright © 2013-2026 菜鸟教程 runoob.com All Rights Reserved.</p>
    </footer>
  );
}
