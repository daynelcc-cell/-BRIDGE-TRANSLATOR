(()=>{'use strict';
const URL='https://lwgeillycitljubenzhv.supabase.co',KEY='sb_publishable_LaA2IPL1J_IWAH0CVMUcBQ_j-BZa2pe',EDGE=URL+'/functions/v1/push-send';
const button=document.createElement('button');button.type='button';button.id='btPushSubscribe';button.textContent='🔔 Activar notificaciones';button.setAttribute('aria-label','Activar notificaciones push');
Object.assign(button.style,{position:'fixed',right:'14px',bottom:'76px',zIndex:'2147483000',padding:'11px 15px',borderRadius:'24px',border:'1px solid #d6b45c',background:'#111827',color:'#f5d477',fontWeight:'700',boxShadow:'0 5px 22px #0008',cursor:'pointer',fontSize:'12px'});
const mount=()=>{if(document.body&&!button.isConnected)document.body.appendChild(button)};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
const bytes=s=>{const p=s+'='.repeat((4-s.length%4)%4),raw=atob(p.replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(raw,c=>c.charCodeAt(0))};
button.addEventListener('click',async()=>{button.disabled=true;const original=button.textContent;button.textContent='Activando…';try{
 if(!('Notification'in window)||!('serviceWorker'in navigator)||!('PushManager'in window))throw Error('Este navegador no admite notificaciones push. Abre BRIDGE TRANSLATOR en Chrome.');
 const permission=await Notification.requestPermission();if(permission!=='granted')throw Error('No se concedió el permiso de notificaciones.');
 if(!window.supabase?.createClient)await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';s.onload=resolve;s.onerror=()=>reject(Error('No se pudo cargar Supabase.'));document.head.appendChild(s)});const sb=window.supabase.createClient(URL,KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
 let {data:{user},error}=await sb.auth.getUser();if(error)throw error;
 if(!user){const a=await sb.auth.signInAnonymously({options:{data:{source:'bridge_translator_push'}}});if(a.error||!a.data?.user)throw Error('No se pudo crear una sesión segura para este dispositivo.');user=a.data.user;}
 const response=await fetch(EDGE,{cache:'no-store'});if(!response.ok)throw Error('No se pudo consultar la configuración push.');
 const config=await response.json();if(!config.vapid_public)throw Error('La clave pública push no está disponible.');
 const reg=await navigator.serviceWorker.register('./sw.js',{scope:'./'});await navigator.serviceWorker.ready;
 let sub=await reg.pushManager.getSubscription();if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:bytes(config.vapid_public)});
 const v=sub.toJSON();const {error:saveError}=await sb.from('push_subscriptions').upsert({user_id:user.id,endpoint:v.endpoint,p256dh:v.keys?.p256dh,auth:v.keys?.auth,user_agent:navigator.userAgent,app_id:'translator'},{onConflict:'endpoint'});
 if(saveError)throw saveError;button.textContent='✓ Notificaciones activadas';button.style.background='#173b2b';button.style.color='#c8f7d8';
 }catch(e){alert(e?.message||'No se pudieron activar las notificaciones.');button.textContent=original}finally{button.disabled=false}
});
})();