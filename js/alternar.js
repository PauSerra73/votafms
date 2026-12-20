
/* ===== Alternar (PC): al avanzar con flecha/Enter/Tab salta al otro competidor. 4x4 / Random = cada casilla (Incremental no alterna); 8x8 / Deluxe = cada 2 casillas ===== */
function altOn(){if(S.alt===undefined){try{S.alt=localStorage.getItem('vfms_alt')==='1'}catch(e){S.alt=false}}return !!S.alt}
function altN(rd,part){const t=((rd&&rd.n)||'')+' '+((part&&part.t)||'');if(/minuto|acape|tem[aá]tic/i.test(t))return 0;if(/12x12/i.test(t))return 3;if(/4x4|deluxe/i.test(t))return 1;if(/8x8|random/i.test(t))return 2;return 0}
function altToggle(){S.alt=!altOn();try{localStorage.setItem('vfms_alt',S.alt?'1':'0')}catch(e){}R()}
function g20Go(d){const n=Object.keys(GRP20).length;S.g20=((S.g20||0)+d+n)%n;R()}
function g20Set(i){S.g20=i;R()}
{const st=document.createElement('style');st.textContent='.altb{float:right;margin:0 0 4px 8px;padding:4px 10px;border-radius:99px;border:1.5px solid var(--ac);background:transparent;color:var(--tx);font:800 12px/1.2 inherit;cursor:pointer}.altb.on{background:var(--ac);color:#111}';document.head.appendChild(st)}
