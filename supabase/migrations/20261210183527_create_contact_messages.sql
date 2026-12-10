/*
 * Crea la tabla de mensajes del formulario público de MatroxMata.
 * - Guarda nombre, correo, servicio, presupuesto opcional, mensaje y fecha.
 * - RLS permanece activado: visitantes pueden insertar, pero no consultar
 *   ni eliminar mensajes. La lectura administrativa se reserva a service_role.
 */

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  service text NOT NULL,
  budget text,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON contact_messages TO service_role;
GRANT INSERT ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit contact form" ON contact_messages;
CREATE POLICY "Anyone can submit contact form"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);