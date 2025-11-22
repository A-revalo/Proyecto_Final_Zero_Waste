import React from "react";


const iconStyle = {
  marginRight: 10,
  color: '#27ae60',
  fontSize: 20,
  verticalAlign: 'middle',
};

const sectionStyle = {
  marginBottom: 32,
  padding: '24px 0',
  borderBottom: '1px solid #e0e0e0',
};

const TerminosCondiciones = () => (
  <div
    className="container"
    style={{
      maxWidth: 800,
      margin: '40px auto',
      background: 'rgba(255,255,255,0.6)',
      borderRadius: 22,
      padding: 44,
      boxShadow: '0 8px 32px #0003',
      fontFamily: 'Segoe UI, Arial, sans-serif',
      backdropFilter: 'blur(8px)',
      WebkitBackdropFilter: 'blur(8px)',
      border: '1.5px solid #e0e0e0',
      transition: 'box-shadow 0.3s',
    }}
  >
    <div style={{ textAlign: 'center', marginBottom: 32 }}>
      <h1 style={{
        color: '#27ae60',
        fontWeight: 800,
        fontSize: 34,
        marginBottom: 8,
        letterSpacing: 1.2,
        textShadow: '0 2px 8px #0001'
      }}>
        Términos y Condiciones de Zero Waste
      </h1>
      
    </div>

    <section style={sectionStyle}>
      <h2 style={{ color: '#3dadb1', fontWeight: 700, fontSize: 22 }}><span style={iconStyle}>✅</span>1. Aceptación de los Términos</h2>
      <p style={{ fontSize: 17, color: '#333', marginTop: 10 }}>
        Al crear una cuenta y utilizar la plataforma Zero Waste, aceptas estos términos y condiciones. Si no estás de acuerdo, no utilices nuestros servicios.<br /><br />
        Estos términos regulan el acceso, registro y uso de la plataforma, así como la participación en actividades, reportes y funcionalidades relacionadas con la gestión de residuos.
      </p>
    </section>

    <section style={sectionStyle}>
      <h2 style={{ color: '#3dadb1', fontWeight: 700, fontSize: 22 }}><span style={iconStyle}>🖥️</span>2. Uso de la Plataforma</h2>
      <ul style={{ fontSize: 16, color: '#444', marginTop: 10, paddingLeft: 24 }}>
        <li>Debes proporcionar información verídica, completa y actualizada durante el registro y uso de la plataforma.</li>
        <li>No puedes utilizar la plataforma para fines ilícitos, fraudulentos, ofensivos o no autorizados.</li>
        <li>El acceso a tu cuenta es personal e intransferible. Eres responsable de mantener la confidencialidad de tus credenciales.</li>
        <li>Está prohibido manipular, dañar o intentar vulnerar la seguridad de la plataforma o de otros usuarios.</li>
        <li>El mal uso de la plataforma puede resultar en la suspensión o cancelación de tu cuenta.</li>
        <li>Zero Waste se reserva el derecho de eliminar contenido o cuentas que incumplan estos términos.</li>
      </ul>
    </section>

    <section style={sectionStyle}>
      <h2 style={{ color: '#3dadb1', fontWeight: 700, fontSize: 22 }}><span style={iconStyle}>🔐</span>3. Privacidad y Protección de Datos</h2>
      <ul style={{ fontSize: 16, color: '#444', marginTop: 10, paddingLeft: 24 }}>
        <li>Tu información será tratada conforme a nuestra <a href="/politicas-seguridad" style={{ color: '#27ae60', textDecoration: 'underline' }}>Política de Privacidad</a> y la normativa vigente.</li>
        <li>Al usar la plataforma, consientes el tratamiento de tus datos para la gestión de residuos, reportes, notificaciones y mejoras del servicio.</li>
        <li>Puedes ejercer tus derechos de acceso, rectificación, actualización o eliminación de datos en cualquier momento.</li>
      </ul>
    </section>

    <section style={sectionStyle}>
      <h2 style={{ color: '#3dadb1', fontWeight: 700, fontSize: 22 }}><span style={iconStyle}>📱</span>4. Responsabilidades del Usuario</h2>
      <ul style={{ fontSize: 16, color: '#444', marginTop: 10, paddingLeft: 24 }}>
        <li>Debes hacer un uso responsable de la plataforma y reportar cualquier incidencia o vulnerabilidad detectada.</li>
        <li>No debes compartir información personal de terceros sin su consentimiento.</li>
        <li>Debes respetar las normas de convivencia y los derechos de otros usuarios.</li>
      </ul>
    </section>

    <section style={sectionStyle}>
      <h2 style={{ color: '#3dadb1', fontWeight: 700, fontSize: 22 }}><span style={iconStyle}>🔄</span>5. Modificaciones y Actualizaciones</h2>
      <p style={{ fontSize: 17, color: '#333', marginTop: 10 }}>
        Zero Waste puede modificar estos términos y condiciones en cualquier momento para adaptarlos a cambios legales, tecnológicos o de funcionamiento. Te notificaremos sobre cambios importantes a través de la plataforma o por correo electrónico.<br /><br />
        El uso continuado de la plataforma tras la actualización implica la aceptación de los nuevos términos.
      </p>
    </section>

    <section style={sectionStyle}>
      <h2 style={{ color: '#3dadb1', fontWeight: 700, fontSize: 22 }}><span style={iconStyle}>⚖️</span>6. Propiedad Intelectual</h2>
      <ul style={{ fontSize: 16, color: '#444', marginTop: 10, paddingLeft: 24 }}>
        <li>Todos los derechos de la plataforma, su contenido, logotipos, imágenes y software pertenecen a Zero Waste o a sus licenciantes.</li>
        <li>Está prohibida la reproducción, distribución o uso no autorizado del contenido sin permiso expreso.</li>
      </ul>
    </section>

    <section style={sectionStyle}>
      <h2 style={{ color: '#3dadb1', fontWeight: 700, fontSize: 22 }}><span style={iconStyle}>🚫</span>7. Limitación de Responsabilidad</h2>
      <ul style={{ fontSize: 16, color: '#444', marginTop: 10, paddingLeft: 24 }}>
        <li>Zero Waste no se responsabiliza por daños derivados del mal uso de la plataforma o por causas ajenas a su control.</li>
        <li>La plataforma puede contener enlaces a sitios de terceros, sobre los que no tenemos control ni responsabilidad.</li>
      </ul>
    </section>

    <section style={{ marginBottom: 0, padding: '24px 0' }}>
      <h2 style={{ color: '#3dadb1', fontWeight: 700, fontSize: 22 }}><span style={iconStyle}>📧</span>8. Contacto</h2>
      <p style={{ fontSize: 17, color: '#333', marginTop: 10 }}>
        Si tienes dudas, sugerencias o inquietudes sobre estos términos y condiciones, contáctanos a <a href="mailto:soporte@zerowaste.com" style={{ color: '#27ae60', textDecoration: 'underline' }}>soporte@zerowaste.com</a>.
      </p>
    </section>
  </div>
);

export default TerminosCondiciones;
