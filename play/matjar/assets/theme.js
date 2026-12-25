/* يطبّق الوضع الليلي قبل ظهور الصفحة حتى لا تومض */
try{var t=localStorage.getItem('mp-theme');document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){}
