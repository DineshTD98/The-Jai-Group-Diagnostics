-- ==============================================================================
-- JAI GROUP – SEED DATA (LATAM Diagnostic Ecosystem)
-- Run this in the Supabase SQL Editor AFTER the migration schema
-- ==============================================================================

-- 1. COUNTRIES
INSERT INTO countries (code, name, region, dial_code, currency) VALUES
  ('BR', 'Brazil', 'LATAM', '+55', 'BRL'),
  ('MX', 'Mexico', 'LATAM', '+52', 'MXN'),
  ('CO', 'Colombia', 'LATAM', '+57', 'COP'),
  ('CL', 'Chile', 'LATAM', '+56', 'CLP'),
  ('PE', 'Peru', 'LATAM', '+51', 'PEN'),
  ('AR', 'Argentina', 'LATAM', '+54', 'ARS'),
  ('EC', 'Ecuador', 'LATAM', '+593', 'USD'),
  ('UY', 'Uruguay', 'LATAM', '+598', 'UYU'),
  ('PY', 'Paraguay', 'LATAM', '+595', 'PYG'),
  ('BO', 'Bolivia', 'LATAM', '+591', 'BOB')
ON CONFLICT (code) DO NOTHING;

-- 2. DIAGNOSTIC CATEGORIES
INSERT INTO diagnostic_categories (name, code, description) VALUES
  ('Next-Generation Sequencing (NGS)', 'NGS', 'High-throughput DNA/RNA sequencing for germline and somatic mutations'),
  ('Hereditary Cancer Diagnostics', 'HER-CANCER', 'BRCA1/2, Lynch Syndrome, and comprehensive hereditary tumor panels'),
  ('Somatic Oncology & Liquid Biopsy', 'SOM-ONC', 'Circulating tumor DNA (ctDNA) and solid tumor profiling panels'),
  ('Clinical Pathology & Histopathology', 'PATH', 'Immunohistochemistry, digital pathology, cytology, and tissue biopsy examination')
ON CONFLICT (code) DO NOTHING;

-- NOTE: Companies, Projects, Products, Activities, Followups, Opportunities,
-- and Documents are initially empty. Add your data through the portal UI
-- or by inserting directly here.
