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

const PoliticasSeguridad = () => (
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
        Políticas de Seguridad y Privacidad
      </h1>
      
    </div>


    <section style={sectionStyle}>
      <h2 style={{ color: '#3dadb1', fontWeight: 700, fontSize: 22 }}><span style={iconStyle}>🔒</span>1. Compromiso con la Privacidad</h2>
      <p style={{ fontSize: 17, color: '#333', marginTop: 10 }}>
        En Zero Waste, valoramos y respetamos tu privacidad. Nos comprometemos a proteger tus datos personales y a garantizar la transparencia en el uso de la información que nos proporcionas.
        <br /><br />
        Nuestra plataforma está diseñada para ayudar a la gestión responsable de residuos en Bogotá, promoviendo la participación comunitaria y el uso de tecnología para mejorar la sostenibilidad ambiental. Toda la información recolectada es tratada bajo estrictos estándares de confidencialidad y ética.
      </p>
    </section>


    <section style={sectionStyle}>
      <h2 style={{ color: '#3dadb1', fontWeight: 700, fontSize: 22 }}><span style={iconStyle}>🗄️</span>2. Protección y Uso de Datos</h2>
      <ul style={{ fontSize: 16, color: '#444', marginTop: 10, paddingLeft: 24 }}>
        <li>Recopilamos únicamente los datos necesarios para la gestión eficiente de residuos, la localización de contenedores, la trazabilidad de rutas y la prestación de nuestros servicios.</li>
        <li>Los datos pueden incluir nombre, correo electrónico, ubicación, historial de solicitudes, reportes de incidencias y preferencias de usuario.</li>
        <li>Tus datos personales se almacenan de forma segura y se utilizan exclusivamente para los fines para los que fueron recabados, como la optimización de rutas, la generación de reportes de impacto y la mejora continua del servicio.</li>
        <li>No vendemos, alquilamos ni compartimos tu información con terceros, salvo que exista una obligación legal o autorización expresa del usuario.</li>
        <li>Podemos utilizar datos anonimizados para análisis estadísticos y estudios de sostenibilidad.</li>
      </ul>
    </section>


    <section style={sectionStyle}>
      <h2 style={{ color: '#3dadb1', fontWeight: 700, fontSize: 22 }}><span style={iconStyle}>🛡️</span>3. Seguridad de la Información</h2>
      <ul style={{ fontSize: 16, color: '#444', marginTop: 10, paddingLeft: 24 }}>
        <li>Implementamos medidas técnicas y organizativas, como cifrado, control de acceso, autenticación de usuarios y auditorías periódicas, para proteger tu información contra accesos no autorizados, pérdida o alteración.</li>
        <li>Realizamos copias de seguridad regulares y monitoreamos la infraestructura para detectar posibles amenazas o vulnerabilidades.</li>
        <li>Capacitamos a nuestro personal en buenas prácticas de seguridad y privacidad, y exigimos el cumplimiento de políticas internas estrictas.</li>
        <li>En caso de incidentes de seguridad, notificaremos a los usuarios afectados y tomaremos las medidas necesarias para mitigar cualquier riesgo.</li>
      </ul>
    </section>


    <section style={sectionStyle}>
      <h2 style={{ color: '#3dadb1', fontWeight: 700, fontSize: 22 }}><span style={iconStyle}>📝</span>4. Derechos de los Usuarios</h2>
      <ul style={{ fontSize: 16, color: '#444', marginTop: 10, paddingLeft: 24 }}>
        <li>Puedes acceder, rectificar, actualizar, limitar o eliminar tus datos personales en cualquier momento.</li>
        <li>Para ejercer estos derechos, contáctanos a <a href="mailto:soporte@zerowaste.com" style={{ color: '#27ae60', textDecoration: 'underline' }}>soporte@zerowaste.com</a> o desde la sección de perfil en la plataforma.</li>
        <li>Responderemos a tus solicitudes en el menor tiempo posible, conforme a la normativa vigente y a los principios de transparencia y equidad.</li>
        <li>Si consideras que tu solicitud no ha sido atendida adecuadamente, puedes presentar una reclamación ante la autoridad de protección de datos correspondiente.</li>
      </ul>
    </section>


    <section style={sectionStyle}>
      <h2 style={{ color: '#3dadb1', fontWeight: 700, fontSize: 22 }}><span style={iconStyle}>🔄</span>5. Cambios en la Política</h2>
      <p style={{ fontSize: 17, color: '#333', marginTop: 10 }}>
        Nos reservamos el derecho de modificar estas políticas para adaptarlas a nuevas legislaciones, recomendaciones de autoridades o mejoras en nuestros procesos internos. Te notificaremos sobre cambios relevantes a través de nuestros canales oficiales y mediante avisos en la plataforma.
      </p>
    </section>


    <section style={sectionStyle}>
      <h2 style={{ color: '#3dadb1', fontWeight: 700, fontSize: 22 }}><span style={iconStyle}>🌱</span>6. Uso de Tecnologías y Cookies</h2>
      <ul style={{ fontSize: 16, color: '#444', marginTop: 10, paddingLeft: 24 }}>
        <li>Utilizamos cookies y tecnologías similares para mejorar la experiencia del usuario, analizar patrones de uso y personalizar el contenido.</li>
        <li>Puedes gestionar tus preferencias de cookies desde la configuración de tu navegador o desde la plataforma.</li>
        <li>No utilizamos cookies para rastrear tu actividad fuera de Zero Waste ni para fines publicitarios de terceros.</li>
      </ul>
    </section>

    <section style={{ marginBottom: 0, padding: '24px 0' }}>
      <h2 style={{ color: '#3dadb1', fontWeight: 700, fontSize: 22 }}><span style={iconStyle}>📧</span>7. Contacto</h2>
      <p style={{ fontSize: 17, color: '#333', marginTop: 10 }}>
        Si tienes dudas, sugerencias o inquietudes sobre nuestras políticas de seguridad y privacidad, no dudes en escribirnos a <a href="mailto:soporte@zerowaste.com" style={{ color: '#27ae60', textDecoration: 'underline' }}>soporte@zerowaste.com</a>.
      </p>
    </section>
  </div>
);

export default PoliticasSeguridad;
