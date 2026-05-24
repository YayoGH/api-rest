insert into users (id, name, email, password_hash)
values
  (
    'f2cf9009-9384-4dab-bce6-eb64c686ef02',
    'Valentina Perez',
    'valentina@taskmanager.dev',
    '$2b$10$oLWFKIbE7H8ASbUmJ8qaNOVGs4voScs9Ff7Qyuey35cqTPrkysZ92'
  ),
  (
    '7f06f3d2-6c3d-461a-bf52-1dc73f22fb7d',
    'Martin Gomez',
    'martin@taskmanager.dev',
    '$2b$10$oLWFKIbE7H8ASbUmJ8qaNOVGs4voScs9Ff7Qyuey35cqTPrkysZ92'
  )
on conflict (email) do nothing;

insert into categories (id, user_id, name)
values
  ('8e6952a2-4f5d-4e7e-8d25-bd1ef985d8f4', 'f2cf9009-9384-4dab-bce6-eb64c686ef02', 'Trabajo'),
  ('09aab14a-8b65-4ac9-b99b-cfe1f0dc707f', 'f2cf9009-9384-4dab-bce6-eb64c686ef02', 'Personal'),
  ('eb4c2829-5bf9-4f0f-a0e8-b7f097ac6463', '7f06f3d2-6c3d-461a-bf52-1dc73f22fb7d', 'Clientes'),
  ('5ac1973d-9ed8-4dd4-9a44-3c77890881cb', '7f06f3d2-6c3d-461a-bf52-1dc73f22fb7d', 'Estudio')
on conflict (user_id, name) do nothing;

insert into tasks (id, user_id, category_id, title, description, status, due_date)
values
  (
    '3f8c14cc-f9cd-4248-9bdf-a9f198e8c11a',
    'f2cf9009-9384-4dab-bce6-eb64c686ef02',
    '8e6952a2-4f5d-4e7e-8d25-bd1ef985d8f4',
    'Preparar demo inicial',
    'Revisar autenticacion, CRUD de tareas y categorias.',
    'en proceso',
    now() + interval '2 days'
  ),
  (
    '57dcb0d1-17ef-4e25-a308-c668443f18b0',
    'f2cf9009-9384-4dab-bce6-eb64c686ef02',
    '09aab14a-8b65-4ac9-b99b-cfe1f0dc707f',
    'Organizar backlog personal',
    'Separar pendientes por prioridad para la semana.',
    'pendiente',
    now() + interval '5 days'
  ),
  (
    '2d2a5201-0c29-42bc-a9c3-6594892ef9f1',
    '7f06f3d2-6c3d-461a-bf52-1dc73f22fb7d',
    'eb4c2829-5bf9-4f0f-a0e8-b7f097ac6463',
    'Enviar propuesta comercial',
    'Cerrar la version final de la propuesta antes del mediodia.',
    'pendiente',
    now() + interval '1 day'
  ),
  (
    '9e1fe29d-6ee8-4fe1-918a-a4dba57e7f26',
    '7f06f3d2-6c3d-461a-bf52-1dc73f22fb7d',
    '5ac1973d-9ed8-4dd4-9a44-3c77890881cb',
    'Completar modulo de SQL',
    'Repasar constraints y claves foraneas de PostgreSQL.',
    'completada',
    now() - interval '1 day'
  )
on conflict (id) do nothing;
