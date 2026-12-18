import SiteFooter from '../components/SiteFooter';
import useDocumentMeta from '../lib/useDocumentMeta';

// Página: /privacidad — Política de Tratamiento de Datos Personales de 180 Grados
// Uso con react-router-dom:  <Route path="/privacidad" element={<Privacidad />} />

const CORREO = "jmendozaangel01@gmail.com";
const ACTUALIZACION = "18 de diciembre de 2026";

function Seccion({ titulo, children }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold mb-3">{titulo}</h2>
      <div className="space-y-3 leading-relaxed text-neutral-300">{children}</div>
    </section>
  );
}

export default function Privacidad() {
  useDocumentMeta({
    title: 'Política de privacidad',
    description: 'Política de privacidad y tratamiento de datos personales de 180 Grados.',
    path: '/privacidad',
  });

  return (
    <>
    <main className="max-w-3xl mx-auto px-6 pt-28 pb-16">
      <h1 className="text-3xl md:text-4xl font-bold">
        Política de Privacidad y Tratamiento de Datos Personales
      </h1>
      <p className="mt-2 text-sm text-neutral-400">Última actualización: {ACTUALIZACION}</p>

      <p className="mt-6 leading-relaxed text-neutral-300">
        Esta política explica cómo 180 Grados recolecta, usa, guarda y protege los datos
        personales de quienes visitan ciento80grados.com, nos contactan o usan nuestras
        herramientas y aplicaciones. Se rige por la Ley 1581 de 2012, el Decreto 1377 de 2013
        (compilado en el Decreto 1074 de 2015) y demás normas colombianas de protección de datos.
      </p>

      <Seccion titulo="1. Responsable del tratamiento">
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Responsable:</strong> Jairo Mendoza, persona natural, bajo la marca 180 Grados</li>
          <li><strong>Domicilio:</strong> Montería, Córdoba, Colombia</li>
          <li><strong>Correo de contacto:</strong> <a className="underline" href={`mailto:${CORREO}`}>{CORREO}</a></li>
          <li><strong>Sitio web:</strong> https://ciento80grados.com</li>
        </ul>
      </Seccion>

      <Seccion titulo="2. Datos que recolectamos">
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Datos de contacto</strong> que nos entregas voluntariamente por formularios, correo o WhatsApp: nombre, correo electrónico, teléfono, empresa y el contenido de tu mensaje.</li>
          <li><strong>Datos de navegación</strong> recogidos con Google Analytics 4 y cookies, solo si los aceptas en el banner de cookies: páginas visitadas, tiempo en el sitio, tipo de dispositivo, navegador y ubicación aproximada (ciudad o país).</li>
          <li><strong>Datos de cuentas de Google</strong>, solo cuando autorizas expresamente a una de nuestras aplicaciones a conectarse con servicios de Google (por ejemplo, Google Calendar). Ver la sección 5.</li>
        </ul>
        <p>No recolectamos datos sensibles ni datos de menores de edad de forma intencional.</p>
      </Seccion>

      <Seccion titulo="3. Finalidades del tratamiento">
        <ul className="list-disc pl-6 space-y-1">
          <li>Responder solicitudes, cotizaciones y consultas.</li>
          <li>Prestar los servicios contratados (desarrollo web, automatizaciones, inteligencia artificial y comercio electrónico).</li>
          <li>Enviar información sobre nuestros servicios, solo si lo autorizas. Puedes retirar esa autorización cuando quieras.</li>
          <li>Medir y mejorar el funcionamiento del sitio web.</li>
          <li>Cumplir obligaciones legales y contractuales.</li>
        </ul>
      </Seccion>

      <Seccion titulo="4. Cookies y analítica">
        <p>
          Usamos Google Analytics 4 con el modo de consentimiento (Consent Mode v2). Las cookies
          de analítica solo se activan si las aceptas en el banner. Puedes cambiar tu decisión
          borrando las cookies de tu navegador. Más información sobre cómo Google usa estos datos:{" "}
          <a className="underline" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">
            policies.google.com/technologies/partner-sites
          </a>.
        </p>
      </Seccion>

      <Seccion titulo="5. Uso de datos de Google (APIs de Google)">
        <p>
          Algunas de nuestras aplicaciones, como nuestro asistente personal, pueden solicitar
          acceso a servicios de Google como Google Calendar. Ese acceso se pide solo con tu
          autorización explícita en la pantalla de consentimiento de Google.
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Usamos esos datos únicamente para la función que solicitaste (por ejemplo, consultar, crear o eliminar eventos de tu calendario cuando lo pides).</li>
          <li>No vendemos estos datos, no los usamos para publicidad y no los compartimos con terceros, salvo lo necesario para operar la función o cuando la ley lo exija.</li>
          <li>No usamos estos datos para entrenar modelos de inteligencia artificial generalizados.</li>
          <li>Puedes revocar el acceso cuando quieras desde{" "}
            <a className="underline" href="https://myaccount.google.com/permissions" target="_blank" rel="noreferrer">myaccount.google.com/permissions</a>.
          </li>
        </ul>
        <p>
          El uso y la transferencia a cualquier otra aplicación de la información recibida de
          las APIs de Google cumplirá con la{" "}
          <a className="underline" href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noreferrer">
            Política de Datos de Usuario de los Servicios de API de Google
          </a>, incluidos los requisitos de Uso Limitado.
        </p>
      </Seccion>

      <Seccion titulo="6. Con quién compartimos los datos">
        <p>
          No vendemos ni alquilamos tus datos. Podemos usar proveedores tecnológicos que los
          procesan en nuestro nombre (por ejemplo, alojamiento web, Google, servicios de correo,
          servidores en la nube y proveedores de inteligencia artificial). Algunos de ellos
          están fuera de Colombia, por lo que puede haber transferencia o transmisión
          internacional de datos. En esos casos exigimos medidas de seguridad adecuadas.
        </p>
      </Seccion>

      <Seccion titulo="7. Seguridad y conservación">
        <p>
          Aplicamos medidas técnicas y administrativas razonables para proteger tus datos
          contra pérdida, acceso no autorizado o uso indebido. Conservamos los datos solo el
          tiempo necesario para cumplir las finalidades descritas o lo que exija la ley.
        </p>
      </Seccion>

      <Seccion titulo="8. Tus derechos">
        <p>Como titular de los datos tienes derecho a:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Conocer, actualizar y rectificar tus datos.</li>
          <li>Pedir prueba de la autorización que nos diste.</li>
          <li>Saber qué uso le hemos dado a tus datos.</li>
          <li>Revocar la autorización o pedir que eliminemos tus datos, cuando no exista un deber legal o contractual de conservarlos.</li>
          <li>Presentar quejas ante la Superintendencia de Industria y Comercio (SIC).</li>
          <li>Acceder gratis a tus datos personales.</li>
        </ul>
      </Seccion>

      <Seccion titulo="9. Cómo ejercer tus derechos">
        <p>
          Escríbenos a <a className="underline" href={`mailto:${CORREO}`}>{CORREO}</a> con tu
          nombre, tu solicitud y un medio de contacto.
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Consultas:</strong> respondemos en máximo 10 días hábiles.</li>
          <li><strong>Reclamos</strong> (corrección, actualización o supresión): respondemos en máximo 15 días hábiles.</li>
        </ul>
        <p>Si no podemos responder en esos plazos, te informaremos el motivo y la nueva fecha, según lo que permite la ley.</p>
      </Seccion>

      <Seccion titulo="10. Cambios a esta política">
        <p>
          Podemos actualizar esta política. Publicaremos la versión vigente en esta página con
          su fecha de actualización. Si el cambio es importante, lo informaremos por los medios
          de contacto disponibles.
        </p>
      </Seccion>
    </main>
    <SiteFooter />
    </>
  );
}
