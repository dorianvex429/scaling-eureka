(() => {
  const links = [{"label": "Home", "href": "index.html"}, {"label": "God’s Plan for Mankind", "href": "God's Plan.htm"}, {"label": "Jubilee Year Revelation", "href": "Jubilee Year Revelation.htm"}, {"label": "2028 – A Condensed Analysis", "href": "2028 - The Condensed Analysis.htm"}, {"label": "Times of Adam", "href": "Times of Adam.htm"}, {"label": "Times of the Jews", "href": "Times of the Jews.htm"}, {"label": "Times of the Gentiles", "href": "Times of the Gentiles.htm"}, {"label": "The Millennial Kingdom", "href": "Millennial Kingdom.htm"}, {"label": "Christ’s Lifetime", "href": "Christ's Lifetime.htm"}, {"label": "Book Information", "href": "Book.htm"}, {"label": "Other Links", "href": "Links.htm"}, {"label": "End-time Articles of Interest", "href": "Endtime Articles of Interest.htm"}, {"label": "Beliefs", "href": "Beliefs.htm"}];
  const current = decodeURIComponent(location.pathname.split("/").pop() || "index.html");
  const shell = document.createElement("div");
  shell.className = "site-shell";

  const mobile = document.createElement("div");
  mobile.className = "site-mobile-bar";
  const toggle = document.createElement("button");
  toggle.className = "site-menu-button";
  toggle.type = "button";
  toggle.setAttribute("aria-expanded", "false");
  toggle.textContent = "☰ Menu";
  toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  const mobileTitle = document.createElement("strong");
  mobileTitle.textContent = "Christ's Return 2028";
  mobile.append(toggle, mobileTitle);

  const sidebar = document.createElement("aside");
  sidebar.className = "site-sidebar";
  const brand = document.createElement("h1");
  brand.className = "site-brand";
  brand.textContent = "Christ's Return 2028";
  const subtitle = document.createElement("p");
  subtitle.className = "site-subtitle";
  subtitle.textContent = "Articles and study materials";
  const nav = document.createElement("nav");
  nav.className = "site-nav";
  nav.setAttribute("aria-label", "Main navigation");
  links.forEach(item => {
    const a = document.createElement("a");
    a.href = item.href.split("/").map(encodeURIComponent).join("/");
    a.textContent = item.label;
    const normalized = item.href.toLowerCase();
    if ((current.toLowerCase() === item.href.toLowerCase()) ||
        (current.toLowerCase() === "home.htm" && item.href === "index.html")) {
      a.setAttribute("aria-current", "page");
    }
    nav.appendChild(a);
  });
  const pdf = document.createElement("a");
  pdf.className = "nav-download";
  pdf.href = "Jubilee%20Year%20Revelation_files/Sabbath%20%26%20Jubilee%20Chart.pdf";
  pdf.textContent = "Sabbath / Jubilee Year Chart (PDF)";
  nav.appendChild(pdf);
  const email = document.createElement("a");
  email.href = "mailto:christsreturn2028@yahoo.com";
  email.textContent = "Contact";
  nav.appendChild(email);
  sidebar.append(brand, subtitle, nav);

  const main = document.createElement("main");
  main.className = "site-main";
  const content = document.createElement("article");
  content.className = "site-content";
  const oldChildren = Array.from(document.body.childNodes);
  oldChildren.forEach(node => {
    if (node.nodeName.toLowerCase() !== "script") content.appendChild(node);
  });
  main.appendChild(content);
  shell.append(mobile, sidebar, main);
  document.body.appendChild(shell);

  document.body.querySelectorAll('a[target="MainFrame"], a[target="_top"]').forEach(a => a.removeAttribute("target"));
  document.body.querySelectorAll("img").forEach(img => {
    img.loading = "lazy";
    img.decoding = "async";
  });
})();
