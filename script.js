// Teks dua bahasa: ubah isi situs di sini
const translations = {
  id: {
    'nav.home': 'Beranda',
    'hero.imgLabel': 'Ahmad Widad menunggang naga',
    'skills.label': 'Keahlian',
    'nav.about': 'Tentang',
    'nav.experience': 'Pengalaman',
    'nav.contact': 'Kontak',
    'hero.desc': 'Merancang infrastruktur jaringan berkinerja tinggi, klaster virtualisasi Proxmox, otomatisasi container Docker, konfigurasi routing & firewall MikroTik, serta implementasi pertahanan keamanan sistem modern.',
    'hero.ctaContact': 'Hubungi Saya',
    'hero.ctaProjects': 'Lihat Proyek',
    'about.p1': 'Saya adalah praktisi di bidang <strong>Network Engineering, DevOps, dan Cybersecurity</strong> dengan fokus mendalam pada administrasi server Linux, arsitektur jaringan enterprise, klaster virtualisasi High-Availability, serta hardening keamanan sistem komputasi.',
    'about.p2': 'Dalam operasional harian dan implementasi sistem produksi, saya aktif mengonfigurasi routing terdistribusi MikroTik, VPN terenkripsi WireGuard, virtualisasi Proxmox VE, deployment container Docker, serta otomatisasi backend menggunakan Python dan Laravel.',
    'about.spec.title': 'Bidang Kompetensi Inti',
    'about.spec1.title': 'Sistem Operasi & Server Linux',
    'about.spec1.desc': 'Ubuntu, Debian, kernel tuning, automation scripting bash, serta manajemen pengguna & hak akses.',
    'about.spec2.title': 'DevOps & Virtualisasi',
    'about.spec2.desc': 'Proxmox VE (KVM/LXC), Docker Compose, orkestrasi container, serta pencadangan otomatis.',
    'about.spec3.desc': 'MikroTik RouterOS, WireGuard VPN tunnel terenkripsi, firewall filter, VLAN tagging, dan traffic routing.',
    'about.spec4.desc': 'Nginx reverse proxy, automated Let\'s Encrypt SSL, rate limiting, header hardening, serta audit keamanan Linux.',
    'tools.title': 'Alat dan platform yang saya kuasai',
    'tools.net': 'Jaringan & keamanan',
    'tools.os': 'Server & sistem operasi',
    'tools.virt': 'Virtualisasi & container',
    'tools.web': 'Web server & SSL',
    'tools.code': 'Pemrograman & database',
    'mk.title': 'MikroTik hingga skala kampus dan instansi',
    'mk.desc': 'Saya merancang, mengonfigurasi, dan merawat jaringan MikroTik untuk kampus, kantor, dan instansi lain. Pengalaman ini saya bangun sebagai Onsite Engineer di jaringan kampus UNISA.',
    'mk.vlan': 'Memisahkan jaringan tiap gedung, lab, dan unit kerja lewat satu jalur trunk.',
    'mk.policy': 'Mengatur jalur internet yang dipakai tiap kelompok pengguna.',
    'mk.nat': 'Membagi akses internet dan menyaring lalu lintas yang tidak diizinkan.',
    'mk.bgp': 'Bertukar rute dengan ISP atau jaringan lain.',
    'mk.building': 'Gedung',
    'mk.lab': 'Lab',
    'mk.office': 'Kantor',
    'mk.portalT': 'Portal login (hotspot)',
    'mk.portal': 'Pengguna Wi-Fi masuk lewat halaman login sebelum mendapat akses internet.',
    'mk.radiusT': 'Server RADIUS',
    'mk.radius': 'Memusatkan akun pengguna, hak akses, dan catatan pemakaian di satu server.',
    'mk.portalBox': 'Portal login',
    'mk.alt': 'Diagram: internet masuk ke router MikroTik yang terhubung ke portal login dan server RADIUS, lalu lewat switch ke VLAN gedung, lab, dan kantor',
    'portfolio.title': 'Koleksi Proyek Unggulan',
    'portfolio.subtitle': 'Implementasi infrastruktur jaringan, modul server Linux, dan platform digital terintegrasi.',
    'p1.desc': 'Platform resmi pertukaran informasi & komunikasi Ikatan Mahasiswa Muhammadiyah Korkom UNISA, automasi alur data, berita, dan administrasi organisasi.',
    'p2.title': 'Sistem Lab PSTI UNISA',
    'p2.desc': 'Sistem presensi laboratorium jaringan PSTI UNISA berbasis web dengan validasi subnet IP lokal dan pemeriksaan gateway untuk absensi mahasiswa yang terverifikasi dan akurat.',
    'p3.title': 'Tugas-SLV (Server Linux)',
    'p3.desc': 'Koleksi skrip otomatisasi konfigurasi server Linux, orkestrasi container Docker, dan dokumentasi provisioning virtual machine untuk lingkungan server.',
    'p4.desc': 'Implementasi terowongan VPN WireGuard performa tinggi dengan enkripsi modern ChaCha20-Poly1305 untuk interkoneksi aman antar jaringan kampus dan remote site.',
    'p5.desc': 'Penyusunan klaster virtualisasi multi-node dengan zero-downtime live migration, sinkronisasi storage ZFS/NFS, dan pemantauan resource server terintegrasi.',
    'p6.desc': 'Gerbang proxy terpusat dengan automated Let\'s Encrypt certificate renewal, HTTP/2 multiplexing, rate-limiting, dan proteksi header keamanan OWASP.',
    'btn.visitWeb': 'Kunjungi Web',
    'btn.visitLab': 'Kunjungi Lab',
    'btn.openGithub': 'Buka GitHub',
    'btn.profileGithub': 'Profil GitHub',
    'exp.title': 'Rekam Jejak & Kontribusi',
    'exp.subtitle': 'Peran aktif dalam akademik kampus dan implementasi infrastruktur teknologi informasi.',
    'exp1.roleSub': 'Laboratorium Komputer & Jaringan',
    'exp1.desc': 'Bertanggung jawab dalam pengelolaan dan pemeliharaan infrastruktur jaringan laboratorium, administrasi server Linux (routing, firewall, subnetting, VLAN), konfigurasi virtualisasi klaster Proxmox VE, serta merancang tools utilitas jaringan seperti <a href="https://labrisetti.unisayogya.ac.id/" target="_blank" rel="noopener">Sistem Lab PSTI (absen-lab)</a> untuk pencatatan presensi terverifikasi gateway lokal.',
    'exp2.desc': 'Bertanggung jawab sebagai Onsite Engineer untuk infrastruktur jaringan ISP PT LifeMedia di lingkungan kampus UNISA: menangani pemeliharaan perangkat distribusi, monitoring throughput & uptime koneksi, instalasi serta troubleshooting perangkat jaringan (MikroTik, switch, access point), dan memastikan reliabilitas layanan internet bagi civitas akademika.',
    'exp3.desc': 'Menyediakan jasa perancangan tunnel VPN WireGuard site-to-site terenkripsi, instalasi klaster Proxmox VE, konfigurasi Nginx reverse proxy, dan audit keamanan firewall Linux.',
    'contact.title': 'Hubungi Saya',
    'contact.subtitle': 'Tertarik mendiskusikan arsitektur jaringan, sistem laboratorium, atau peluang kolaborasi? Kirimkan pesan di bawah ini.',
    'contact.nameLabel': 'Nama Lengkap',
    'contact.namePlaceholder': 'Masukkan nama Anda',
    'contact.emailLabel': 'Alamat Email',
    'contact.emailPlaceholder': 'nama@domain.com',
    'contact.msgLabel': 'Pesan Anda',
    'contact.msgPlaceholder': 'Tuliskan pesan atau topik diskusi di sini...',
    'contact.submit': 'Tulis di email',
    'contact.note': 'Tombol ini membuka aplikasi email Anda dengan pesan yang sudah terisi.',
    'contact.opened': 'Email sudah disiapkan. Kalau aplikasi email tidak terbuka, kirim langsung ke ahmadwidad54@gmail.com.',
    'nav.skills': 'Keahlian',
    'nav.work': 'Proyek',
    'nav.menu': 'Buka menu',
    'skip': 'Lewati ke isi'
  },
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.experience': 'Experience',
    'nav.contact': 'Contact',
    'hero.desc': 'Designing high-performance network infrastructure, Proxmox virtualization clusters, Docker container automation, MikroTik routing & firewall configurations, and modern system security defenses.',
    'hero.ctaContact': 'Contact Me',
    'hero.ctaProjects': 'View Projects',
    'about.p1': 'I am a practitioner in <strong>Network Engineering, DevOps, and Cybersecurity</strong> with a deep focus on Linux server administration, enterprise network architecture, High-Availability virtualization clusters, and computing system security hardening.',
    'about.p2': 'In daily operations and production deployments, I actively configure distributed MikroTik routing, encrypted WireGuard VPNs, Proxmox VE virtualization, Docker container deployments, and backend automation using Python and Laravel.',
    'about.spec.title': 'Core Areas of Expertise',
    'about.spec1.title': 'Linux OS & Server Administration',
    'about.spec1.desc': 'Ubuntu, Debian, kernel tuning, bash automation scripting, and user & access privilege management.',
    'about.spec2.title': 'DevOps & Virtualization',
    'about.spec2.desc': 'Proxmox VE (KVM/LXC), Docker Compose, container orchestration, and automated backups.',
    'about.spec3.desc': 'MikroTik RouterOS, encrypted WireGuard VPN tunnels, firewall filtering, VLAN tagging, and traffic routing.',
    'about.spec4.desc': 'Nginx reverse proxy, automated Let\'s Encrypt SSL, rate limiting, header hardening, and Linux security auditing.',
    'tools.title': 'Tools and platforms I work with',
    'tools.net': 'Networking & security',
    'tools.os': 'Servers & operating systems',
    'tools.virt': 'Virtualization & containers',
    'tools.web': 'Web servers & SSL',
    'tools.code': 'Programming & databases',
    'mk.title': 'MikroTik at campus and institution scale',
    'mk.desc': 'I design, configure, and maintain MikroTik networks for campuses, offices, and other institutions. I built this experience as an Onsite Engineer on the UNISA campus network.',
    'mk.vlan': 'Separates the networks of each building, lab, and department over one trunk link.',
    'mk.policy': 'Sets which internet path each group of users takes.',
    'mk.nat': 'Shares internet access and filters traffic that is not allowed.',
    'mk.bgp': 'Exchanges routes with ISPs or other networks.',
    'mk.building': 'Building',
    'mk.lab': 'Lab',
    'mk.office': 'Office',
    'mk.portalT': 'Login portal (hotspot)',
    'mk.portal': 'Wi-Fi users sign in on a login page before they get internet access.',
    'mk.radiusT': 'RADIUS server',
    'mk.radius': 'Keeps user accounts, access rights, and usage records on one central server.',
    'mk.portalBox': 'Login portal',
    'mk.alt': 'Diagram: internet enters a MikroTik router connected to a login portal and a RADIUS server, then passes through a switch to building, lab, and office VLANs',
    'portfolio.title': 'Featured Projects',
    'portfolio.subtitle': 'Implementations of network infrastructure, Linux server modules, and integrated digital platforms.',
    'p1.desc': 'Official information & communication portal for IMM Korkom UNISA, automating data workflows, news publishing, and organizational administration.',
    'p2.title': 'PSTI UNISA Lab System',
    'p2.desc': 'Web-based network lab attendance system for PSTI UNISA featuring local IP subnet validation and gateway verification for accurate student check-ins.',
    'p3.title': 'Tugas-SLV (Linux Server)',
    'p3.desc': 'Collection of Linux server configuration automation scripts, Docker container orchestration, and virtual machine provisioning docs for server environments.',
    'p4.desc': 'High-performance WireGuard VPN tunnel deployment with modern ChaCha20-Poly1305 encryption for secure interconnection between campus networks and remote sites.',
    'p5.desc': 'Multi-node virtualization cluster architecture with zero-downtime live migration, ZFS/NFS storage replication, and integrated server resource monitoring.',
    'p6.desc': 'Centralized proxy gateway with automated Let\'s Encrypt certificate renewal, HTTP/2 multiplexing, rate limiting, and OWASP security header protection.',
    'btn.visitWeb': 'Visit Web',
    'btn.visitLab': 'Visit Lab',
    'btn.openGithub': 'Open GitHub',
    'btn.profileGithub': 'GitHub Profile',
    'exp.title': 'Track Record & Contributions',
    'exp.subtitle': 'Active roles in campus academics and IT infrastructure implementation.',
    'exp1.roleSub': 'Computer & Network Laboratory',
    'exp1.desc': 'Responsible for managing and maintaining laboratory network infrastructure, Linux server administration (routing, firewall, subnetting, VLAN), Proxmox VE cluster virtualization, and building network utility tools such as <a href="https://labrisetti.unisayogya.ac.id/" target="_blank" rel="noopener">PSTI Lab System (absen-lab)</a> for local gateway-verified attendance.',
    'exp2.desc': 'Serving as Onsite Engineer for PT LifeMedia ISP network infrastructure at UNISA campus: handling distribution device maintenance, throughput & uptime monitoring, installation and troubleshooting of network hardware (MikroTik, switches, access points), and ensuring reliable internet service for the academic community.',
    'exp3.desc': 'Providing services for encrypted site-to-site WireGuard VPN tunnel design, Proxmox VE cluster setup, Nginx reverse proxy configuration, and Linux firewall security auditing.',
    'contact.title': 'Contact Me',
    'contact.subtitle': 'Interested in discussing network architecture, laboratory systems, or collaboration opportunities? Send a message below.',
    'contact.nameLabel': 'Full Name',
    'contact.namePlaceholder': 'Enter your name',
    'contact.emailLabel': 'Email Address',
    'contact.emailPlaceholder': 'name@domain.com',
    'contact.msgLabel': 'Your Message',
    'contact.msgPlaceholder': 'Write your message or discussion topic here...',
    'contact.submit': 'Write in email',
    'contact.note': 'This button opens your email app with the message filled in.',
    'contact.opened': 'Your email is ready. If no email app opened, write to ahmadwidad54@gmail.com.',
    'nav.skills': 'Skills',
    'hero.imgLabel': 'Ahmad Widad riding a dragon',
    'skills.label': 'Skills',
    'nav.work': 'Projects',
    'nav.menu': 'Open menu',
    'skip': 'Skip to content'
  }
};

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

// Bahasa
// Isi index.html ditulis dalam bahasa Inggris (bahasa awal); pilihan pengunjung disimpan
let currentLang = 'en';
function applyLanguage(lang) {
  currentLang = lang === 'id' ? 'id' : 'en';
  try { localStorage.setItem('widad-lang', currentLang); } catch {}
  document.documentElement.lang = currentLang;
  const dict = translations[currentLang];
  $$('[data-i18n]').forEach((el) => { el.textContent = dict[el.dataset.i18n]; });
  $$('[data-i18n-html]').forEach((el) => { el.innerHTML = dict[el.dataset.i18nHtml]; });
  $$('[data-i18n-placeholder]').forEach((el) => { el.placeholder = dict[el.dataset.i18nPlaceholder]; });
  $$('[data-i18n-label]').forEach((el) => { el.setAttribute('aria-label', dict[el.dataset.i18nLabel]); });
  $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === currentLang));
}
$$('[data-lang]').forEach((b) => b.addEventListener('click', () => applyLanguage(b.dataset.lang)));
let saved = null;
try { saved = localStorage.getItem('widad-lang'); } catch {}
if (saved === 'id') applyLanguage('id');

// Menu mobile
const nav = $('#nav');
const burger = $('#burger');
function setMenu(open) {
  nav.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
}
burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
$('#links').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('click', (e) => { if (!nav.contains(e.target)) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); burger.focus(); }
});

// Scroll: latar navigasi, tautan aktif, dan naga yang naik saat hero digulir
const stage = $('#stage');
const links = [...$$('#links a')];
const sections = links.map((a) => $(a.getAttribute('href')));
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let queued = false;
function onScroll() {
  queued = false;
  nav.classList.toggle('solid', scrollY > 60);
  let active = -1;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.35) active = i; });
  links.forEach((a, i) => (i === active ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  if (!calm.matches && scrollY < innerHeight * 1.2) stage.style.setProperty('--sy', scrollY);
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

// Naga mengikuti kursor dengan halus
if (matchMedia('(hover: hover)').matches && !calm.matches) {
  let tx = 0, ty = 0, x = 0, y = 0, running = false;
  const step = () => {
    x += (tx - x) * 0.07;
    y += (ty - y) * 0.07;
    stage.style.setProperty('--px', x.toFixed(4));
    stage.style.setProperty('--py', y.toFixed(4));
    running = Math.abs(tx - x) + Math.abs(ty - y) > 0.002;
    if (running) requestAnimationFrame(step);
  };
  $('#home').addEventListener('pointermove', (e) => {
    tx = (e.clientX / innerWidth) * 2 - 1;
    ty = (e.clientY / innerHeight) * 2 - 1;
    if (!running) { running = true; requestAnimationFrame(step); }
  });
}

// Formulir: situs ini statis, jadi pesan diteruskan lewat aplikasi email pengunjung
$('#contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = $('#name').value.trim();
  const body = $('#message').value.trim() + '\n\n' + name + '\n' + $('#email').value.trim();
  location.href = 'mailto:ahmadwidad54@gmail.com?subject=' + encodeURIComponent('Portfolio: ' + name) + '&body=' + encodeURIComponent(body);
  const note = $('#note');
  note.dataset.i18n = 'contact.opened';
  note.textContent = translations[currentLang]['contact.opened'];
});
