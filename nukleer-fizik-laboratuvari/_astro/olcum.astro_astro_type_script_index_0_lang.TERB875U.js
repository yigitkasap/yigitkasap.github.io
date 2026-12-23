import{a as e,c as t,d as n,f as r,i,l as a,n as o,o as s,r as c,s as l,t as u,u as d}from"./arayuz-spektrum.Dr5DjaIz.js";var f={D01:{ad:`HPGe dedektörü`,sekme:`cihaz`,sec:`.cp-sahne`,adim:`1. ve 2. adımlarda`},D02:{ad:`Sıvı azot dewar'ı`,sekme:`cihaz`,sec:`[data-b="dewar"]`,adim:`2. adımda`},D03:{ad:`Kurşun zırh`,sekme:`cihaz`,sec:`[data-b="kapak"]`,adim:`7. adımda`},E01:{ad:`NIM kasası`,sekme:`cihaz`,sec:`[data-b="nim"]`,adim:`4. adımda`},E02:{ad:`Ön yükselteç beslemesi`,sekme:`cihaz`,sec:`[data-b="kablo"]`,adim:`3. adımda`},E03:{ad:`Yüksek gerilim kaynağı`,sekme:`cihaz`,sec:`[data-b="hv"]`,adim:`5. adımda`},E04:{ad:`Yükselteç`,sekme:`cihaz`,sec:`[data-b="kazanc"]`,adim:`8. adımda (ölçüm sırasında)`},E05:{ad:`Çok kanallı analizör (MCA)`,sekme:`spektrum`,sec:`.sp-kutu`,adim:`8.–10. adımlarda`}},p=e=>`<a class="uc-b" href="${l(`laboratuvar/`)}?sec=${e}" target="_blank" rel="noopener" aria-label="${f[e].ad}: 3B laboratuvarda gör (yeni sekme)">3B'de gör</a>`,m=[1,5,10,25],h=[.5,1,2],g=new d;window.nlSim=g;var _=function(t,i){t.classList.add(`cp`),t.innerHTML=`
  <section class="cp-sahne cer" aria-label="Dedektör, zırh ve dewar">
    <div class="cp-bas"><b>Dedektör, zırh ve dewar ${p(`D01`)}</b><span class="sc">laboratuvar saati · <span data-g="saat">0</span></span></div>
    <div class="cp-sahne-ic">
      <svg viewBox="0 0 330 330" role="img" aria-label="Kurşun zırhın kesiti: içinde dedektör, altında sıvı azot kabı">
        <defs><clipPath id="dewar-ic"><rect x="92" y="246" width="116" height="76" rx="16"/></clipPath></defs>
        <g filter="url(#el2)" fill="none" stroke="#23262e" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">
          <rect x="28" y="92" width="244" height="128" fill="#e3dccb"/>
          <path d="M40 104l14 -12M40 128l50 -36M40 152l52 -38M40 176l52 -38M40 200l52 -38M52 216l40 -30M210 216l50 -36M208 190l52 -38M208 166l52 -38M208 142l52 -38M208 118l36 -26" stroke-width=".8" opacity=".45"/>
          <rect x="98" y="92" width="104" height="128" fill="#f3d6cb" stroke-width="1.4"/>
          <rect x="132" y="158" width="36" height="62" rx="4" fill="#fbf8f0"/>
          <rect x="144" y="220" width="12" height="28" fill="#fbf8f0"/>
          <rect x="92" y="246" width="116" height="76" rx="16" fill="#fbf8f0"/>
          <rect data-g="azot-dolgu" x="92" y="246" width="116" height="76" fill="#cfe0dc" stroke="none" clip-path="url(#dewar-ic)"/>
          <rect x="92" y="246" width="116" height="76" rx="16"/>
          <path d="M20 90h300" stroke-width="1.2"/>
          <g data-g="kapak" class="kapak"><rect x="24" y="66" width="252" height="24" rx="3" fill="#e3dccb" stroke-width="2.2"/><circle cx="40" cy="78" r="3.5" fill="#23262e"/><circle cx="260" cy="78" r="3.5" fill="#23262e"/></g>
          <g data-g="kaynak" class="kaynak"><circle cx="150" r="6.5" cy="0" fill="#e2a93b"/></g>
          <rect x="296" y="118" width="11" height="150" rx="5.5" fill="#fbf8f0"/>
          <rect data-g="isi-dolgu" x="298.5" y="118" width="6" height="150" rx="3" stroke="none"/>
          <circle data-g="isi-top" cx="301.5" cy="276" r="10"/>
        </g>
        <g font-family="Shantell Sans, cursive" font-size="12.5" font-weight="600" fill="#23262e">
          <text x="34" y="60">kapak</text>
          <text x="34" y="236">kurşun zırh</text>
          <text x="174" y="204" font-size="11.5">dedektör</text>
          <text x="150" y="292" text-anchor="middle" data-g="azot-yazi">azot</text>
          <text x="150" y="308" text-anchor="middle" font-size="11.5" fill="#5b5a55">dewar</text>
          <text data-g="kaynak-yazi" x="164" y="0" font-size="11.5" fill="#b4452d"></text>
          <text x="301" y="108" text-anchor="middle" data-g="isi-yazi" font-size="12">K</text>
        </g>
      </svg>
      <div class="cp-yan">
        <div class="etiket cer" data-b="etiket">
          <div class="sc">Örnek dedektör etiketi</div>
          <dl>
            <div><dt>Tip</dt><dd>${r.model}</dd></div>
            <div><dt>Bias polaritesi</dt><dd><b>POZİTİF (+)</b></dd></div>
            <div><dt>Önerilen gerilim</dt><dd><b>+${e(r.gerilim)} V</b></dd></div>
          </dl>
          <p class="el">Örnek değerlerdir. Gerçek değer dedektörün etiketinde.</p>
        </div>
        <dl class="cp-gosterge">
          <div><dt>Azot seviyesi</dt><dd data-g="azot">%0</dd></div>
          <div><dt>Dedektör sıcaklığı</dt><dd data-g="isi">–</dd></div>
        </dl>
      </div>
    </div>
    <div class="cp-kontrol">
      <fieldset data-b="dewar"><legend>Dewar ${p(`D02`)}</legend>
        <button class="dug k" data-e="doldur">Doldur</button>
        <button class="dug k acik" data-e="bekle6">6 saat bekle</button>
        <small>Dolumu gerçekte sorumlu yapar. Soğuma saatler sürer; burada zaman ileri sarılır.</small>
      </fieldset>
      <fieldset data-b="kapak"><legend>Zırh kapağı ${p(`D03`)}</legend>
        <button class="dug k" data-e="kapak" data-g="kapak-dug">Kapağı aç</button>
        <small data-g="kapak-yazi">Kapak kapalı.</small>
      </fieldset>
      <fieldset class="cp-kaynak" data-b="kaynak"><legend>Kaynak <span class="ornek">örnek: her biri 37 kBq</span></legend>
        <div class="cp-kaynaklar">${n.map(e=>`<label><input type="checkbox" data-kaynak="${e.id}"> <span>${e.ad}</span></label>`).join(``)}</div>
        <label class="cp-mesafe">Dedektöre uzaklık <select data-e="mesafe">${m.map(e=>`<option value="${e}">${e} cm</option>`).join(``)}</select></label>
        <small>Kaynağı sorumlu verir ve kayda geçirir; sen zırhın içine, dedektöre değdirmeden koyarsın.</small>
      </fieldset>
    </div>
  </section>

  <section class="cp-nim cer kalin" aria-label="NIM kasası ve modüller">
    <div class="cp-bas"><b>NIM kasası ${p(`E01`)}</b><span class="sc">elektronik rafı</span></div>
    <div class="cp-moduller">
      <div class="modul" data-b="nim">
        <div class="modul-ad sc">Kasa gücü</div>
        <button class="salter" data-e="nim" aria-pressed="false"><span></span><i>KAPALI</i></button>
        <div class="lambalar"><span class="lamba" data-g="l-nim"></span> güç</div>
      </div>
      <div class="modul genis" data-b="hv">
        <div class="modul-ad sc">Yüksek gerilim · 0–5 kV ${p(`E03`)}</div>
        <div class="hv">
          <div class="hv-sol">
            <div class="lambalar"><span class="lamba" data-g="l-on"></span> ON <span class="lamba k" data-g="l-over"></span> OVERLOAD <span class="lamba k" data-g="l-shut"></span> SHUTDOWN</div>
            <svg class="kadran" viewBox="0 0 120 108" aria-hidden="true">
              <g filter="url(#el2)" fill="none" stroke="#23262e" stroke-linecap="round">
                ${[0,1,2,3,4,5].map(e=>{let t=(-135+54*e)*Math.PI/180;return`<path stroke-width="1.6" d="M${(60+42*Math.sin(t)).toFixed(1)} ${(58-42*Math.cos(t)).toFixed(1)}L${(60+49*Math.sin(t)).toFixed(1)} ${(58-49*Math.cos(t)).toFixed(1)}"/>`}).join(``)}
                <circle cx="60" cy="58" r="34" fill="#fbf8f0" stroke-width="2"/>
                <g data-g="ibre"><path d="M60 58L60 30" stroke="#b4452d" stroke-width="3.4"/></g>
                <circle cx="60" cy="58" r="5" fill="#23262e"/>
              </g>
              <g font-family="Alegreya Sans, sans-serif" font-size="11" font-weight="700" fill="#23262e" text-anchor="middle">
                ${[0,1,2,3,4,5].map(e=>{let t=(-135+54*e)*Math.PI/180;return`<text x="${(60+56*Math.sin(t)).toFixed(1)}" y="${(62-56*Math.cos(t)).toFixed(1)}">${e}</text>`}).join(``)}
              </g>
            </svg>
          </div>
          <div class="hv-sag">
            <dl class="cp-gosterge">
              <div><dt>Kadran</dt><dd data-g="hv-ayar">0 V</dd></div>
              <div><dt>Dedektördeki gerilim</dt><dd data-g="hv-cikis">0 V</dd></div>
            </dl>
            <input type="range" min="0" max="5000" step="50" value="0" data-e="hv-kadran" aria-label="Yüksek gerilim kadranı (volt)">
            <div class="hv-adim">
              <button class="dug k acik" data-hv="-500">−500</button><button class="dug k acik" data-hv="-100">−100</button>
              <button class="dug k acik" data-hv="100">+100</button><button class="dug k acik" data-hv="500">+500</button>
            </div>
            <div class="gurultu"><span class="sc">Gürültü</span><div class="cubuk"><i data-g="gurultu"></i></div><span data-g="yatisma" class="el"></span></div>
            <button class="dug k acik" data-e="bekle1">1 dakika bekle</button>
          </div>
        </div>
        <div class="hv-alt">
          <div><button class="salter" data-e="hv" aria-pressed="false"><span></span><i>HV OFF</i></button></div>
          <div><button class="dug k acik" data-e="reset">RESET</button></div>
          <div class="polarite"><span class="sc">Polarite <small>(anahtarı arka panelde)</small></span>
            <span><button class="dug k acik" data-pol="POS" aria-pressed="false">POS +</button><button class="dug k acik" data-pol="NEG" aria-pressed="false">NEG −</button></span></div>
        </div>
        <p class="ornek-not el">Örnek dedektör: +${e(r.gerilim)} V. Gerçek değer dedektörün etiketinde.</p>
      </div>
      <div class="modul" data-b="kazanc">
        <div class="modul-ad sc">Yükselteç ${p(`E04`)}</div>
        <label class="kazanc">Kazanç <select data-e="kazanc">${h.map(t=>`<option value="${t}"${t===1?` selected`:``}>×${e(t,+(t<1))}</option>`).join(``)}</select></label>
        <small data-g="kazanc-yazi"></small>
      </div>
    </div>
    <div class="cp-kablo" data-b="kablo">
      <span class="sc">Kablolar ${p(`E02`)}</span>
      ${a.map(e=>`<button class="kablo" data-kablo="${e.ad}" aria-pressed="false"><b>${e.etiket}</b><small>${e.aciklama}</small><i></i></button>`).join(``)}
    </div>
  </section>`;let o=e=>t.querySelector(e),c=e=>o(`[data-g="${e}"]`),l=o(`[data-e="hv-kadran"]`),u=!1,d={doldur:()=>i.doldur(),bekle6:()=>i.bekle(21600),bekle1:()=>i.bekle(60),kapak:()=>i.kapakAyarla(!i.kapakAcik),nim:()=>i.nimAyarla(!i.nim),hv:()=>i.hvAcik?i.hvKapat():i.hvAc(),reset:()=>i.reset()};t.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&(t.dataset.e&&d[t.dataset.e]?d[t.dataset.e]():t.dataset.hv?i.hvAyarla(i.hvAyar+Number(t.dataset.hv)):t.dataset.pol?i.polariteAyarla(t.dataset.pol):t.dataset.kablo&&i.kabloDegistir(t.dataset.kablo),g())}),t.addEventListener(`change`,e=>{let t=e.target;t.dataset.kaynak?i.kaynakDegistir(t.dataset.kaynak):t.dataset.e===`mesafe`?i.mesafeAyarla(Number(t.value)):t.dataset.e===`kazanc`?i.kazancAyarla(Number(t.value)):t.dataset.e===`hv-kadran`&&(u=!1,i.hvAyarla(Number(t.value))),g(!0)}),l.addEventListener(`input`,()=>{u=!0,c(`hv-ayar`).textContent=`${e(Number(l.value))} V (bırakınca uygulanır)`});let f=(e,t,n)=>{e.value!==t&&(n||document.activeElement!==e)&&(e.value=t)};function g(n=!1){c(`saat`).textContent=s(i.t);let r=76*i.azot,a=c(`azot-dolgu`);a.setAttribute(`y`,String(322-r)),a.setAttribute(`height`,String(r)),c(`azot-yazi`).textContent=`azot %${Math.round(i.azot*100)}`;let d=c(`azot`);d.textContent=`%${Math.round(i.azot*100)}${i.azot<.2?` · az`:``}`,d.classList.toggle(`uyari`,i.azot<.2);let p=c(`isi`);p.textContent=`${e(i.sicaklik)} K · ${i.soguk?`soğuk, hazır`:`sıcak`}`,p.classList.toggle(`uyari`,!i.soguk);let m=Math.max(.04,Math.min(1,(i.sicaklik-60)/240)),h=c(`isi-dolgu`);h.setAttribute(`y`,String(118+150*(1-m))),h.setAttribute(`height`,String(150*m+6));let g=i.soguk?`#2f7a78`:`#b4452d`;h.setAttribute(`fill`,g),c(`isi-top`).setAttribute(`fill`,g),c(`isi-yazi`).textContent=`${Math.round(i.sicaklik)} K`,c(`kapak`).classList.toggle(`acik`,i.kapakAcik),c(`kapak-dug`).textContent=i.kapakAcik?`Kapağı kapat`:`Kapağı aç`,c(`kapak-yazi`).textContent=i.kapakAcik?`Kapak açık: fon yüksek.`:`Kapak kapalı.`;let _=c(`kaynak`),v=c(`kaynak-yazi`),y=i.kaynaklar.length>0,b=150-{1:2,5:14,10:28,25:44}[i.mesafe];_.style.display=y?``:`none`,_.setAttribute(`transform`,`translate(0 ${b})`),v.textContent=y?`${i.mesafe} cm`:``,v.setAttribute(`y`,String(b+4));for(let e of t.querySelectorAll(`[data-kaynak]`))e.checked=i.kaynaklar.includes(e.dataset.kaynak);f(o(`[data-e="mesafe"]`),String(i.mesafe),n);let x=(e,t,n,r)=>{e.setAttribute(`aria-pressed`,String(t)),e.querySelector(`i`).textContent=t?n:r};x(o(`[data-e="nim"]`),i.nim,`AÇIK`,`KAPALI`),x(o(`[data-e="hv"]`),i.hvAcik,`HV ON`,`HV OFF`),c(`l-nim`).classList.toggle(`yanik`,i.nim),c(`l-on`).classList.toggle(`yanik`,i.nim&&i.hvAcik&&!i.kapanma),c(`l-over`).classList.toggle(`yanik`,i.nim&&i.asiriYuk>0),c(`l-shut`).classList.toggle(`yanik`,i.nim&&i.kapanma),u||(l.value=String(i.hvAyar),c(`hv-ayar`).textContent=`${e(i.hvAyar)} V`),c(`ibre`).setAttribute(`transform`,`rotate(${-135+270*(u?Number(l.value):i.hvAyar)/5e3} 60 58)`);let S=i.hvCikis;c(`hv-cikis`).textContent=S?`${i.polarite===`POS`?`+`:`−`}${e(S)} V`:`0 V`,c(`gurultu`).style.width=`${Math.round(i.gurultuGosterge*100)}%`,c(`yatisma`).textContent=i.nim?i.yatisma>0?`yatışıyor: ${Math.ceil(i.yatisma)} s`:S?`durgun`:``:``;for(let e of t.querySelectorAll(`[data-pol]`)){let t=e.dataset.pol===i.polarite;e.setAttribute(`aria-pressed`,String(t)),e.classList.toggle(`acik`,!t)}f(o(`[data-e="kazanc"]`),String(i.kazanc),n),c(`kazanc-yazi`).textContent=`≈ ${e(.75/i.kazanc,3)} keV/kanal · 0–${e(Math.round(3072/i.kazanc/100)*100)} keV`;for(let e of t.querySelectorAll(`[data-kablo]`)){let t=i.kablo[e.dataset.kablo];e.setAttribute(`aria-pressed`,String(t)),e.querySelector(`i`).textContent=t?`takılı`:`takılı değil`}}return{guncelle:()=>g()}}(document.getElementById(`cihaz`),g),v=u(document.getElementById(`spektrum`),g),y=document.getElementById(`adimlar`),b=null,x=0,S=``;function C(){g.adim!==x&&(x=g.adim,b=null);let e=g.mod===`rehber`,n=I(),a=`<div class="mod-sec">
      <button class="dug k${e?``:` acik`}" data-mod="rehber" aria-pressed="${e}">Rehberli</button>
      <button class="dug k${e?` acik`:``}" data-mod="serbest" aria-pressed="${!e}">Serbest</button></div>`,o;if(e){let e=b??Math.min(g.adim,t.length-1),s=g.adim>=t.length;o=`${a}<h2>Rehberli ölçüm</h2>
      <p class="ilerleme">${s?`11 adımın hepsi tamam`:`Adım ${g.adim+1} / 11`}</p>
      <ol class="adimlar">${t.map((t,a)=>{let o=a<g.adim?`tamam`:a===g.adim?`simdi`:`sonra`,c=a===e&&!(s&&b==null)?`<div class="adim-ic"><p>${i(t.ne)}</p>
              ${t.alt?`<ul class="alt-liste">${t.alt(g).map(([e,t])=>`<li class="${t?`ok`:``}">${i(e)}</li>`).join(``)}</ul>`:``}
              ${a===0&&o===`simdi`?`<div class="etiket cer yalniz-tel"><div class="sc">Örnek dedektör etiketi</div>
                <dl><div><dt>Bias polaritesi</dt><dd><b>${r.polarite===`POS`?`POZİTİF (+)`:`NEGATİF (−)`}</b></dd></div><div><dt>Önerilen gerilim</dt><dd><b>+${r.gerilim.toLocaleString(`tr-TR`)} V</b></dd></div></dl></div>
              <div class="etiket-form">
                <label>Bias polaritesi <select data-f="pol"><option value="">seç…</option><option value="POS">Pozitif (+)</option><option value="NEG">Negatif (−)</option></select></label>
                <label>Önerilen gerilim <select data-f="v"><option value="">seç…</option><option value="2000">2000 V</option><option value="3000">3000 V</option><option value="4000">4000 V</option></select></label>
                <button class="dug k" data-e="etiket">Etiketten okudum</button></div>`:``}
              <p class="neden"><span class="sc">Neden?</span>${i(t.neden)}</p>
              ${o===`simdi`&&n.sekme!==`adim`?`<button class="dug k yalniz-tel git-dug" data-git>${i(n.ad)}: ${w[n.sekme]} sekmesi ›</button>`:``}</div>`:``;return`<li class="${o}"><button class="bas-dug" data-adim="${a}" aria-expanded="${!!c}"><span class="no">${t.no}</span><b>${i(t.baslik)}</b></button>${c}</li>`}).join(``)}</ol>
      ${s?`<div class="bitti"><p><b>Ölçüm tamam.</b> Dedektörü hazırladın, fonu ve kaynağı ölçtün, kalibre ettin, tepeyi okudun ve her şeyi sırasıyla kapattın. Şimdi serbest modda dene ya da görevlere geç.</p>
        <button class="dug k" data-mod="serbest">Serbest moda geç</button> <a class="dug k acik" href="${l(`gorevler/`)}">Görevlere git</a></div>`:``}
      <div class="panel-alt"><button class="dug k acik" data-e="bastan">Baştan başla</button></div>`}else o=`${a}<h2>Serbest mod</h2>
      <div class="serbest-not"><p>Bütün kontroller açık, adım sırası zorlanmaz. Tehlikeli bir işlemde simülasyon yine durur ve nedenini anlatır. Bir başlangıç seç ya da olduğun yerden devam et:</p>
        <button class="dug k" data-e="hazir">Hazır dedektör: soğuk, +3000 V, kalibresiz</button>
        <button class="dug k acik" data-e="sifir">Sıfırdan: sıcak dedektör, her şey kapalı</button>
        <button class="dug k acik" data-e="azot">Dene: azot bitmek üzere</button>
        <p>Deneyebileceklerin: kapak açıkken ölç ve fonu karşılaştır; Co-60'ı 1 cm'ye koy ve ölü zamana bak; kazancı değiştir ve tepelerin kaydığını gör; Na-22'nin 511 keV tepesinin neden daha geniş olduğunu ölç.</p></div>`;o!==S&&(S=o,y.innerHTML=o)}y.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(t){if(t.dataset.mod)g.mod=t.dataset.mod,b=null,g.kontrol();else if(t.dataset.adim){let e=Number(t.dataset.adim);b=b===e?null:e}else if(t.dataset.git!=null){z();return}else if(t.dataset.e===`etiket`){let e=y.querySelector(`[data-f="pol"]`).value,t=Number(y.querySelector(`[data-f="v"]`).value);if(!e||!t){c(`İki kutuyu da doldur: değerler cihaz panelindeki örnek etikette.`);return}g.etiketOnayla(e,t)}else t.dataset.e===`bastan`?(g.zamanHizi=1,g.sifirla(`rehber`),v.roiSil()):t.dataset.e===`hazir`?g.hazirla({}):t.dataset.e===`sifir`?g.sifirla(`serbest`):t.dataset.e===`azot`&&(g.hazirla({kaynaklar:[`cs137`],kalibre:!0}),g.azot=.003,g.zamanHizi=100,g.baslat(),c(`Dewar'da çok az azot kaldı. Ölçüm sürüyor; zaman ×100 hızda akıyor.`));H()}});var w={adim:`Adım`,cihaz:`Cihazlar`,spektrum:`Spektrum`},T=document.getElementById(`olcum`),E=document.getElementById(`serit`),D=document.getElementById(`sekmeler`),O=matchMedia(`(prefers-reduced-motion: reduce)`).matches,k=`adim`,A=!1,j=``,M=null,N=0,P=0,F=0;function I(){let e=(e,t)=>({sekme:`cihaz`,sec:e,ad:t}),t=(e,t)=>({sekme:`spektrum`,sec:e,ad:t});switch(g.adim){case 0:return{sekme:`adim`,sec:`.etiket-form`,ad:`Etiket kutuları`};case 1:return e(`[data-b="dewar"]`,`Dewar`);case 2:return e(`[data-b="kablo"]`,`Kablolar`);case 3:return e(`[data-b="nim"]`,`Kasa gücü`);case 4:return e(`[data-b="hv"]`,`Yüksek gerilim`);case 5:return t(`.sp-ust`,`Başlat düğmesi`);case 6:return g.calisiyor?t(`.sp-ust`,`Durdur ve Sil`):e(`[data-b="kapak"]`,`Kapak ve kaynak`);case 7:return g.azot<.3?e(`[data-b="dewar"]`,`Dewar`):t(`.sp-ust`,`Başlat düğmesi`);case 8:return t(`.sp-kal`,`Kalibrasyon`);case 9:return t(`.sp-tuval`,`Spektrum`);case 10:return g.bayrak.kayit?g.kaynaklar.length?e(`[data-b="kapak"]`,`Kapak ve kaynak`):g.hvAcik||g.hvAyar>0?e(`[data-b="hv"]`,`Yüksek gerilim`):e(`[data-b="nim"]`,`Kasa gücü`):t(`.sp-arac`,`Durdur ve indir`);default:return{sekme:`adim`,sec:`.bitti`,ad:`Özet`}}}function L(e,t){if(k=e,T.dataset.sekme=e,M===e&&(M=null),A=!1,H(),!B.matches)return;let n=t&&T.querySelector(t)||T;n.scrollIntoView({block:`start`,behavior:O?`auto`:`smooth`}),n!==T&&(n.classList.remove(`odak`),n.offsetWidth,n.classList.add(`odak`),setTimeout(()=>n.classList.remove(`odak`),2200))}function R(){let e=g.mod===`rehber`,n=g.adim>=t.length,r=I();g.adim>F&&e?(N=g.adim,clearTimeout(P),P=window.setTimeout(()=>{N=0,H()},5e3),M=r.sekme===k?null:r.sekme,A=!1):M&&M!==r.sekme&&(M=r.sekme===k?null:r.sekme),g.adim<F&&(N=0,M=null),F=g.adim;let a=``;if(e&&k!==`adim`){let e=t[Math.min(g.adim,t.length-1)],o=N&&!n?`<span class="serit-tamam">✓ ${N}. adım tamam · sıradaki</span>`:``,s=`<button class="dug k serit-git" data-git aria-label="${n?`Özete git`:r.sekme===k?`Göster: ${i(r.ad)}`:`${i(r.ad)}: ${w[r.sekme]} sekmesine geç`}">${n?`Özet ›`:r.sekme===k?`Göster`:`${w[r.sekme]} ›`}</button>`;a=n?`<div class="serit-ust"><div class="serit-bas"><span class="no">✓</span><span class="serit-yazi"><small>Rehberli ölçüm</small><b>11 adımın hepsi tamam</b></span></div>${s}</div>`:`<div class="serit-ust"><button class="serit-bas" data-ac aria-expanded="${A}"><span class="no">${e.no}</span><span class="serit-yazi"><small>${o||`Adım ${e.no} / 11 ${A?`▴`:`▾`}`}</small><b>${i(e.baslik)}</b></span></button>${s}</div>
          ${A?`<div class="serit-ic"><p>${i(e.ne)}</p><p class="neden"><span class="sc">Neden?</span>${i(e.neden)}</p></div>`:``}
          ${e.alt?`<ul class="alt-liste">${e.alt(g).map(([e,t])=>`<li class="${t?`ok`:``}">${i(e)}</li>`).join(``)}</ul>`:``}`}a!==j&&(j=a,E.innerHTML=a),E.hidden=!a,E.classList.toggle(`yeni`,!!N);let o=e=>D.querySelector(`[data-g="${e}"]`);o(`s-adim`).textContent=e?n?`hepsi tamam`:`${g.adim+1} / 11`:`serbest mod`,o(`s-cihaz`).textContent=g.nim?g.hvAcik?`HV ${g.hvCikis} V`:`kasa açık`:`kasa kapalı`,o(`s-spektrum`).textContent=g.calisiyor?`ölçüm sürüyor`:g.gercek>0?`durdu`:`boş`;for(let e of D.querySelectorAll(`button`)){let t=e.dataset.sekme;t===k?e.setAttribute(`aria-current`,`true`):e.removeAttribute(`aria-current`),e.classList.toggle(`ipucu`,M===t),e.classList.toggle(`surer`,t===`spektrum`&&g.calisiyor)}}var z=()=>{let e=I();L(e.sekme,e.sec)};D.addEventListener(`click`,e=>{let t=e.target.closest(`button[data-sekme]`);t&&L(t.dataset.sekme)}),E.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&(t.dataset.git==null?t.dataset.ac!=null&&(A=!A,H()):z())});var B=matchMedia(`(max-width:767px), (orientation:landscape) and (max-height:500px) and (pointer:coarse)`),V=()=>{document.body.classList.toggle(`sekmeli`,B.matches),D.hidden=!B.matches,B.matches?T.dataset.sekme=k:delete T.dataset.sekme};B.addEventListener(`change`,()=>{V(),H()}),V();function H(){_.guncelle(),v.guncelle(),C(),R()}o(g,H);{let e=(new URLSearchParams(location.search).get(`cihaz`)||``).toUpperCase(),t=f[e],n=document.getElementById(`gezGeldi`);if(t){let r=()=>{if(B.matches){L(t.sekme,t.sec);return}let e=document.querySelector(`.olcum ${t.sec}`);e&&(e.scrollIntoView({block:`center`,behavior:O?`auto`:`smooth`}),e.classList.remove(`odak`),e.offsetWidth,e.classList.add(`odak`),setTimeout(()=>e.classList.remove(`odak`),2200))};n.innerHTML=`<span><b>3B gezintiden geldin:</b> ${i(t.ad)}. Rehberli ölçümde bu cihaz ${t.adim} kullanılır.</span>
        <span class="gg-dug"><button class="dug k" type="button" data-gg="goster">Göster</button><a class="dug k acik" href="${l(`laboratuvar/`)}?sec=${e}">3B'ye dön</a></span>`,n.hidden=!1,n.querySelector(`[data-gg="goster"]`).addEventListener(`click`,r);let a=()=>setTimeout(r,150);document.readyState===`complete`?a():addEventListener(`load`,a,{once:!0})}}