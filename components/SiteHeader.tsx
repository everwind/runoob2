import Link from 'next/link';

const navItems = [
  { href: '/', label: '首页' },
  { href: '/tools', label: '菜鸟工具' },
  { href: '/tutorials/html/html-tutorial', label: '参考手册' },
  { href: '/search', label: '站内搜索' }
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="topbar container">
        <Link className="brand" href="/">
          <span className="brand-mark">R</span>
          <span>
            <strong>菜鸟教程</strong>
            <small>学的不仅是技术，更是梦想！</small>
          </span>
        </Link>
        <form className="header-search" action="/search">
          <input name="q" placeholder="搜索教程、章节、工具" />
          <button type="submit">搜索</button>
        </form>
      </div>
      <nav className="main-nav">
        <div className="container nav-inner">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <span className="nav-placeholder">用户笔记</span>
          <span className="nav-placeholder">测验/考试</span>
          <span className="nav-placeholder">本地书签</span>
        </div>
      </nav>
    </header>
  );
}
