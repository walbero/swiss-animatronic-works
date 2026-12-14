const jsonResponse=(data,status=200,headers={})=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store',...headers}});

export async function onRequestPost(){
  return jsonResponse({ok:true},200,{'set-cookie':'saw_research_notice=1; Path=/api/research; HttpOnly; Secure; SameSite=Strict; Max-Age=3600'});
}
