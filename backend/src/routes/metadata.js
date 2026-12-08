// Route: /api/metadata  —  Reference data (countries, categories)
import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

const COUNTRIES = [
  { code:'BR', name:'Brazil', region:'LATAM', dial_code:'+55', currency:'BRL' },
  { code:'MX', name:'Mexico', region:'LATAM', dial_code:'+52', currency:'MXN' },
  { code:'CO', name:'Colombia', region:'LATAM', dial_code:'+57', currency:'COP' },
  { code:'CL', name:'Chile', region:'LATAM', dial_code:'+56', currency:'CLP' },
  { code:'PE', name:'Peru', region:'LATAM', dial_code:'+51', currency:'PEN' },
  { code:'AR', name:'Argentina', region:'LATAM', dial_code:'+54', currency:'ARS' },
  { code:'EC', name:'Ecuador', region:'LATAM', dial_code:'+593', currency:'USD' },
  { code:'UY', name:'Uruguay', region:'LATAM', dial_code:'+598', currency:'UYU' },
  { code:'PY', name:'Paraguay', region:'LATAM', dial_code:'+595', currency:'PYG' },
  { code:'BO', name:'Bolivia', region:'LATAM', dial_code:'+591', currency:'BOB' },
];

const CATEGORIES = [
  { code:'NGS', name:'Next-Generation Sequencing (NGS)', description:'High-throughput DNA/RNA sequencing' },
  { code:'HER-CANCER', name:'Hereditary Cancer Diagnostics', description:'BRCA1/2, Lynch Syndrome panels' },
  { code:'SOM-ONC', name:'Somatic Oncology & Liquid Biopsy', description:'ctDNA and solid tumor profiling' },
  { code:'PATH', name:'Clinical Pathology & Histopathology', description:'IHC, digital pathology, cytology' },
];

router.get('/countries', requireAuth, (req, res) => res.json(COUNTRIES));
router.get('/categories', requireAuth, (req, res) => res.json(CATEGORIES));

export default router;
