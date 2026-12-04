/* DEBUGLY */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var CMDS={
  ua:{title:'parse user-agent',html:'<div class="field"><label>USER AGENT STRING</label><textarea id="uaIn" rows="3">Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36</textarea></div><button class="btn" id="uaGo">parse</button><div class="out" id="uaOut">等待解析…</div>'},
  headers:{title:'http headers',html:'<div class="msg">常用请求头速查 · 点击复制</div><div class="out" id="hdrOut"></div>'},
  color:{title:'color convert',html:'<div class="field"><label>HEX / RGB / HSL</label><input id="colIn" value="#00ff88"></div><button class="btn" id="colGo">convert</button><div class="out" id="colOut">—</div>'},
  hash:{title:'quick hash',html:'<div class="field"><label>TEXT</label><input id="hIn" value="debugly"></div><button class="btn" id="hGo">compute sha-256</button><div class="out" id="hOut">—</div>'},
  json:{title:'json lint',html:'<div class="field"><label>JSON</label><textarea id="jIn" rows="4">{"a":1,"b":[true,false]}</textarea></div><button class="btn" id="jGo">lint</button><div class="out" id="jOut">—</div>'}
};
var cur='ua';
function load(){
  $('#cmdline').textContent=CMDS[cur].title;
  $('#content').innerHTML=CMDS[cur].html;
  bind();
}
function bind(){
  if(cur==='ua'){
    $('#uaGo').addEventListener('click',function(){
      var s=$('#uaIn').value;
      var os=/Windows NT 10/.test(s)?'Windows 10':/Windows NT 6.3/.test(s)?'Windows 8.1':/Mac OS X/.test(s)?'macOS':/Linux/.test(s)?'Linux':/Android/.test(s)?'Android':/iPhone|iPad/.test(s)?'iOS':'未知';
      var br=/Edg\//.test(s)?'Edge':/Chrome\//.test(s)?'Chrome':/Firefox\//.test(s)?'Firefox':/Safari\//.test(s)?'Safari':'未知';
      var ver=(s.match(/(Chrome|Firefox|Edg|Safari)\/([\d.]+)/)||[])[2]||'未知';
      $('#uaOut').innerHTML='<span class="k">os</span>      <span class="v">'+os+'</span>\n<span class="k">browser</span> <span class="v">'+br+'</span>\n<span class="k">version</span> <span class="v">'+ver+'</span>\n<span class="k">mobile</span>  <span class="v">'+/Mobile|Android|iPhone/.test(s)+'</span>\n<span class="k">engine</span>  <span class="v">'+(/WebKit/.test(s)?'WebKit':'Trident/Other')+'</span>';
    });
  }else if(cur==='headers'){
    var hs=[['User-Agent','浏览器标识'],['Accept','可接受内容类型'],['Accept-Language','语言偏好'],['Accept-Encoding','压缩编码'],['Content-Type','请求体类型'],['Authorization','认证凭证'],['Referer','来源页面'],['Cache-Control','缓存策略'],['X-Requested-With','Ajax 标识'],['Cookie','会话凭证']];
    $('#hdrOut').innerHTML=hs.map(function(h){return '<span class="k">'+h[0]+'</span>  <span class="v">'+h[1]+'</span>'}).join('\n');
  }else if(cur==='color'){
    $('#colGo').addEventListener('click',function(){
      var v=$('#colIn').value.trim().replace('#','');
      if(!/^[0-9a-f]{6}$/i.test(v)){$('#colOut').textContent='无效 HEX';return}
      var r=parseInt(v.substr(0,2),16),g=parseInt(v.substr(2,2),16),b=parseInt(v.substr(4,2),16);
      $('#colOut').innerHTML='<span class="k">hex</span>  <span class="v">#'+v.toUpperCase()+'</span>\n<span class="k">rgb</span>  <span class="v">'+r+', '+g+', '+b+'</span>\n<span class="k">css</span>  <span class="v">rgb('+r+','+g+','+b+')</span>';
    });
  }else if(cur==='hash'){
    $('#hGo').addEventListener('click',function(){
      crypto.subtle.digest('SHA-256',new TextEncoder().encode($('#hIn').value)).then(function(d){
        $('#hOut').innerHTML='<span class="k">sha256</span> <span class="v">'+Array.prototype.map.call(new Uint8Array(d),function(x){return ('0'+x.toString(16)).slice(-2)}).join('')+'</span>';
      });
    });
  }else if(cur==='json'){
    $('#jGo').addEventListener('click',function(){
      try{var o=JSON.parse($('#jIn').value);$('#jOut').innerHTML='<span class="k">status</span> <span class="v">valid</span>\n<span class="k">keys</span>  <span class="v">'+Object.keys(o).join(', ')+'</span>'}
      catch(e){$('#jOut').textContent='invalid: '+e.message}
    });
  }
}
document.querySelectorAll('.sidebar button').forEach(function(b){b.addEventListener('click',function(){
  document.querySelectorAll('.sidebar button').forEach(function(x){x.classList.remove('on')});
  b.classList.add('on');cur=b.getAttribute('data-c');load();
})});
load();
})();
