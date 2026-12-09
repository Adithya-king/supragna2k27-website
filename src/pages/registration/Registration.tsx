import PageMetadata from '../../site/PageMetadata';
import { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FiPhone } from 'react-icons/fi';
import PageShell from '../../site/PageShell';
import { FEES } from '../../data/festival';
import { SPONSOR_PHONE } from '../../data/payment';
import { registrationContext } from '../../data/registrationContext';
import oneDayQr from './campx-one-day.jpg';
import twoDaysQr from './campx-two-days.jpg';
import './register.css';

type PassId = (typeof FEES)[number]['id'];

const CAMPX_REGISTRATION = {
  '1-day': { url: 'https://vrsec.campx.in/sahe/events/public/register/b-HCbDtPbE', qr: oneDayQr },
  '2-days': { url: 'https://vrsec.campx.in/sahe/events/public/register/c-xjQ0g6TR', qr: twoDaysQr },
} satisfies Record<PassId, { url: string; qr: string }>;

export default function Registration() {
  const { search } = useLocation();
  const navigate = useNavigate();
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const sponsor = params.get('for') === 'sponsorship';
  const context = useMemo(() => registrationContext(params), [params]);
  const setMode = (s: boolean) => navigate(s ? '/register?for=sponsorship' : '/register', { replace: true });

  const registration = (
    <div className="wrap rg-main">
      {context.name && <p className="fineprint">Event of interest: <strong>{context.name}</strong>. Check the event’s eligibility and rules before registering.</p>}
      {context.invalid && <p className="rg-err" role="alert">The event link is not recognised. You can still choose a festival pass.</p>}
      <p className="fineprint">Choose a pass or scan its QR code to register and pay on CampX.</p>
      <div className="rg-pass">
        {FEES.map(fee => (
          <a key={fee.id} className={params.get('pass') === fee.id ? 'rg-opt is-on' : 'rg-opt'} href={CAMPX_REGISTRATION[fee.id].url}>
            <span className="rg-opt-label">{fee.label}</span>
            <span className="rg-opt-price">₹{fee.price}</span>
            <img className="rg-campx-qr" src={CAMPX_REGISTRATION[fee.id].qr} width={224} height={224} alt="" />
            <span>Continue to CampX <span aria-hidden="true">→</span></span>
          </a>
        ))}
      </div>
    </div>
  );

  const sponsorship = (
    <div className="wrap">
      <div className="rg-main">
        <div className="frame rg-done">
          <span className="tag">Sponsorship</span>
          <h2 className="h-lg">Partner with SUPRAGNA 2K27</h2>
          <p className="lede">
            Call the sponsorship team to discuss your package.
          </p>
          <div className="rg-actions">
            <a className="btn rg-call" href={`tel:${SPONSOR_PHONE.tel}`}><FiPhone aria-hidden="true" /> Call {SPONSOR_PHONE.display}</a>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <PageShell kanji={sponsor ? '援' : '登'} eyebrow={sponsor ? 'Sponsorship' : 'Registration · per person'}
      title={sponsor ? <>Become a <span className="gold">sponsor</span></> : <>Get your <span className="gold">pass</span></>}
      lede={sponsor
        ? 'Put your brand in front of the festival. Talk to the team about sponsorship.'
        : 'Rs. 300 for one day or Rs. 500 for both days. One pass covers central events and school competitions on the days it is valid. Each event’s eligibility and team limits still apply.'}>
      <PageMetadata>
        <title>{`${sponsor ? 'Sponsorship' : 'Register'} | SUPRAGNA 2K27`}</title>
        <meta name="description" content="Register for SUPRAGNA 2K27, 19 & 20 February 2027. Rs. 300 for one day, Rs. 500 for two days. Contact the team for sponsorship." />
      </PageMetadata>
      <section className="sp-section rg">
        <div className="wrap no-print">
          <div className="rg-switch" role="group" aria-label="Register as">
            <button type="button" aria-pressed={!sponsor} onClick={() => setMode(false)}>Registration</button>
            <button type="button" aria-pressed={sponsor} onClick={() => setMode(true)}>Sponsorship</button>
          </div>
        </div>
        {sponsor ? sponsorship : registration}
      </section>
    </PageShell>
  );
}
