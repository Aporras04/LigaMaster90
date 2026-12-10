<?php
/* ==========================================================================
   enviar.php: recibe el formulario de Apóyanos (apoyanos.html)
   1. Envía a la fundación un correo con los datos del aporte y un enlace
      para responder por WhatsApp con la plantilla ya escrita.
   2. Envía al donante la plantilla de correo (correo/plantilla-aporte.html).
   3. Guarda una línea en registros/aportes.csv (protegido por .htaccess).
   Necesita un hosting con PHP y la función mail() activa (casi todos los
   hostings compartidos la tienen).
   ========================================================================== */

// ---------- CONFIGURE AQUÍ ----------
$CORREO_FUNDACION = 'contacto@ligamaster90.example';   // a dónde llegan los formularios
$CORREO_REMITENTE = 'no-responder@ligamaster90.example'; // debe ser un correo del MISMO dominio del sitio
$NOMBRE_FUNDACION = 'Fundación Liga Master 90';
// ------------------------------------

header('Content-Type: text/html; charset=utf-8');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: apoyanos.html#formulario'); exit; }

function limpio($k, $max = 500) {
  $v = isset($_POST[$k]) ? trim((string)$_POST[$k]) : '';
  $v = str_replace(["\r", "\n"], ' ', $v);
  return mb_substr(strip_tags($v), 0, $max, 'UTF-8');
}
function volver($estado) { header('Location: gracias.html?estado=' . $estado); exit; }

// trampa para robots: un campo oculto que las personas no llenan
if (limpio('web') !== '') volver('ok');

$nombre     = limpio('nombre', 120);
$correo     = filter_var(limpio('correo', 160), FILTER_VALIDATE_EMAIL);
$whatsapp   = preg_replace('/[^0-9+]/', '', limpio('whatsapp', 30));
$frecuencia = limpio('frecuencia', 20) === 'mensual' ? 'mensual' : 'unico';
$monto      = str_replace(',', '.', limpio('monto', 12));
$campana    = limpio('campana', 80);
$mensaje    = isset($_POST['mensaje']) ? mb_substr(strip_tags(trim((string)$_POST['mensaje'])), 0, 1500, 'UTF-8') : '';
$idioma     = limpio('idioma', 2) === 'en' ? 'en' : 'es';

if ($nombre === '' || !$correo || !preg_match('/^[0-9]+(\.[0-9]{1,2})?$/', $monto)) volver('error');

$frecuenciaTexto = $frecuencia === 'mensual'
  ? ($idioma === 'en' ? 'monthly' : 'mensual')
  : ($idioma === 'en' ? 'one-off' : 'único');
$montoTexto = '$' . number_format((float)$monto, 2, '.', ',');

// número de WhatsApp en formato internacional de Ecuador (09... -> 5939...)
$wa = ltrim($whatsapp, '+');
if (preg_match('/^0\d{9}$/', $wa)) $wa = '593' . substr($wa, 1);

// ---------- plantilla para el donante ----------
$plantillaArchivo = __DIR__ . '/correo/plantilla-aporte' . ($idioma === 'en' ? '-en' : '') . '.html';
if (!is_file($plantillaArchivo)) $plantillaArchivo = __DIR__ . '/correo/plantilla-aporte.html';
$plantilla = file_get_contents($plantillaArchivo);
$reemplazos = [
  '{{nombre}}'     => htmlspecialchars($nombre, ENT_QUOTES, 'UTF-8'),
  '{{frecuencia}}' => $frecuenciaTexto,
  '{{monto}}'      => $montoTexto,
  '{{destino}}'    => htmlspecialchars($campana, ENT_QUOTES, 'UTF-8'),
];
$cuerpoDonante = strtr($plantilla, $reemplazos);

// texto corto de la plantilla para WhatsApp (el mismo mensaje, sin formato)
$textoWhatsapp = $idioma === 'en'
  ? "Hello $nombre, thank you for your $frecuenciaTexto gift of $montoTexto to the $NOMBRE_FUNDACION. We have sent the payment details to your email."
  : "Hola $nombre, gracias por tu aporte $frecuenciaTexto de $montoTexto a la $NOMBRE_FUNDACION. Te enviamos a tu correo los datos para realizarlo.";
$enlaceWhatsapp = $wa !== '' ? 'https://wa.me/' . $wa . '?text=' . rawurlencode($textoWhatsapp) : '';

// ---------- correos ----------
function enviar($para, $asunto, $html, $de, $nombreDe, $responderA = '') {
  $cab  = "MIME-Version: 1.0\r\n";
  $cab .= "Content-Type: text/html; charset=UTF-8\r\n";
  $cab .= 'From: =?UTF-8?B?' . base64_encode($nombreDe) . "?= <$de>\r\n";
  if ($responderA) $cab .= "Reply-To: $responderA\r\n";
  return mail($para, '=?UTF-8?B?' . base64_encode($asunto) . '?=', $html, $cab);
}

$e = function ($s) { return htmlspecialchars($s, ENT_QUOTES, 'UTF-8'); };
$cuerpoFundacion = '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#121a2e">'
  . '<h2 style="margin:0 0 12px">Nuevo formulario de aporte</h2>'
  . '<p><b>Nombre:</b> ' . $e($nombre) . '<br><b>Correo:</b> ' . $e($correo) . '<br><b>WhatsApp:</b> ' . ($whatsapp ? $e($whatsapp) : 'no indicó')
  . '<br><b>Frecuencia:</b> ' . $e($frecuenciaTexto) . '<br><b>Monto:</b> ' . $e($montoTexto) . '<br><b>Destino:</b> ' . $e($campana)
  . '<br><b>Idioma:</b> ' . $e($idioma) . '</p>'
  . ($mensaje !== '' ? '<p><b>Mensaje:</b><br>' . nl2br($e($mensaje)) . '</p>' : '')
  . ($enlaceWhatsapp ? '<p><a href="' . $e($enlaceWhatsapp) . '" style="display:inline-block;background:#1f8f4e;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none">Responder por WhatsApp con la plantilla</a></p>' : '')
  . '<p style="color:#606574;font-size:13px">Al donante ya se le envió la plantilla de correo con los datos de pago.</p></div>';

$ok1 = enviar($CORREO_FUNDACION, "Aporte $frecuenciaTexto de $montoTexto: $nombre", $cuerpoFundacion, $CORREO_REMITENTE, $NOMBRE_FUNDACION, $correo);
$asuntoDonante = $idioma === 'en' ? "Your gift to the $NOMBRE_FUNDACION" : "Tu aporte a la $NOMBRE_FUNDACION";
$ok2 = enviar($correo, $asuntoDonante, $cuerpoDonante, $CORREO_REMITENTE, $NOMBRE_FUNDACION, $CORREO_FUNDACION);

// ---------- registro ----------
$dir = __DIR__ . '/registros';
if (is_dir($dir) && is_writable($dir)) {
  $f = fopen($dir . '/aportes.csv', 'a');
  if ($f) {
    fputcsv($f, [date('Y-m-d H:i'), $nombre, $correo, $whatsapp, $frecuencia, $monto, $campana, $idioma, $mensaje]);
    fclose($f);
  }
}

volver($ok1 ? 'ok' : 'error');
