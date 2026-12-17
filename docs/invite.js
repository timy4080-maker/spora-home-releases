const get=id=>document.getElementById(id);
const hash=location.hash.slice(1);
const url='https://timy4080-maker.github.io/spora-home-releases/#'+hash;
function init(){
  if(!hash)return;
  if(!/^[A-Za-z0-9_-]{96}$/.test(hash))return invalid();
  const raw=atob(hash.replace(/-/g,'+').replace(/_/g,'/'));
  let until=0;
  for(let i=0;i<8;i++)until=until*256+raw.charCodeAt(i);
  if(until<=Date.now() || until>Date.now()+3630000)return invalid();
  get('title').textContent='Вас приглашают в Spora';
  get('info').textContent='Уже установили приложение? Откройте его. Если устанавливаете впервые, кнопка скачивания скопирует приглашение в буфер обмена. При первом запуске Spora проверит его.';
  const open=get('open'),save=get('save');
  open.href='spora://invite/v1#'+hash;
  open.hidden=save.hidden=false;
  save.onclick=async()=>{
    if(Date.now()>=until)return invalid();
    try{
      await navigator.clipboard.writeText(url);
      get('status').textContent='Откройте скачанный APK, установите Spora и нажмите «Открыть». До запуска ничего не копируйте. Если приглашение не появилось, вернитесь сюда и нажмите «Открыть Spora».';
    }catch{
      get('status').textContent='Браузер не разрешил копирование. После установки вернитесь сюда и нажмите «Открыть Spora».';
    }
    get('apk').click();
  };
}
function invalid(){
  get('open').hidden=get('save').hidden=true;
  get('title').textContent='Ссылка недействительна';
  get('info').textContent='Попросите новую ссылку. Проверьте дату и время на телефоне.';
}
window.addEventListener('hashchange',()=>location.reload());
init();