/* يطبّق الوضع الليلي واللغة قبل ظهور الصفحة حتى لا تومض */
try { var t = localStorage.getItem('hd-theme'), l = localStorage.getItem('hd-lang'), d = document.documentElement; d.dataset.theme = t || 'light'; if (l === 'en') { d.lang = 'en'; d.dir = 'ltr'; } } catch (e) {}
