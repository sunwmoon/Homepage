const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
});
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia('(min-width: 761px)').addEventListener('change', closeMenu);
document.querySelector('#year').textContent = String(new Date().getFullYear());

// Ion beam panel. Elastic two-body kinematics for a 2 MeV helium-4 beam:
// backscattering at 170 degrees, or forward recoil at 30 degrees when the target is lighter than helium.
const HE = 4.0026, BEAM = 2.0, BACK = 170 * Math.PI / 180, RECOIL = 30 * Math.PI / 180;
const ELEMENTS = [['H', 'Hydrogen', 1.008], ['D', 'Deuterium', 2.014], ['Be', 'Beryllium', 9.012], ['C', 'Carbon', 12.011], ['O', 'Oxygen', 15.999], ['Si', 'Silicon', 28.085], ['Fe', 'Iron', 55.845], ['Mo', 'Molybdenum', 95.95], ['W', 'Tungsten', 183.84]];
const energyOf = m => m > HE
  ? BEAM * ((Math.sqrt(m * m - (HE * Math.sin(BACK)) ** 2) + HE * Math.cos(BACK)) / (HE + m)) ** 2
  : BEAM * 4 * HE * m / (HE + m) ** 2 * Math.cos(RECOIL) ** 2;
const picker = document.querySelector('.picker');
if (picker) {
  const NS = 'http://www.w3.org/2000/svg', $ = id => document.getElementById(id);
  const axisX = e => 40 + e / BEAM * 440;
  const marks = $('marks');
  ELEMENTS.forEach(([s, , m]) => {
    if (m < HE) return;
    const line = document.createElementNS(NS, 'path');
    line.setAttribute('d', `M${axisX(energyOf(m))} 268V290`); line.setAttribute('stroke', '#8fa0e6'); line.setAttribute('stroke-width', '2'); marks.append(line);
  });
  const show = i => {
    const [symbol, name, m] = ELEMENTS[i], e = energyOf(m), back = m > HE;
    [...picker.children].forEach((b, n) => b.setAttribute('aria-pressed', String(n === i)));
    const r = 11 + 9 * Math.cbrt(m) / Math.cbrt(183.84) * 2.2;
    $('atom').setAttribute('r', r); $('atom-label').textContent = symbol;
    const length = 40 + 150 * e / BEAM;
    const angle = back ? Math.PI - 0.3 : 0.52;
    const x0 = 290 + Math.cos(angle) * (r + 6), y0 = 110 + Math.sin(angle) * (r + 6);
    const x1 = x0 + Math.cos(angle) * length, y1 = y0 + Math.sin(angle) * length;
    $('out').setAttribute('d', `M${x0} ${y0}L${x1} ${y1}`);
    $('out-label').textContent = `${back ? 'He' : symbol} ${e.toFixed(2)} MeV`;
    $('out-label').setAttribute('x', x1); $('out-label').setAttribute('y', y1 + 26);
    $('in').setAttribute('d', `M40 110H${290 - r - 10}`);
    $('pin').setAttribute('transform', `translate(${axisX(e)} 0)`); $('pin-label').textContent = symbol;
    $('reading').innerHTML = back
      ? `<strong>${name}: helium backscattered at ${e.toFixed(2)} MeV</strong>Helium retains more energy when it scatters from a heavier atom, so the measured energy identifies the element. This is the basis of Rutherford backscattering spectrometry (RBS).`
      : `<strong>${name}: recoil at ${e.toFixed(2)} MeV</strong>Helium cannot backscatter from an atom lighter than itself. The target atom recoils forward and is detected at 30°. This is the basis of elastic recoil detection (ERD), used to quantify hydrogen isotopes.`;
  };
  ELEMENTS.forEach(([s, name], i) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = s; b.setAttribute('aria-label', name);
    b.addEventListener('click', () => show(i)); picker.append(b);
  });
  show(8);
}
