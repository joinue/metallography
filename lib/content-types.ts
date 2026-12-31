/**
 * Types for the materials and standards content in data/materials.json and
 * data/standards.json. Safe to import from client components.
 */

export interface Material {
  id: string
  name: string
  slug?: string | null
  category: string
  hardness?: string | null
  composition: string
  microstructure: string
  heat_treatment?: string | null
  special_notes?: string | null
  common_etchants?: string[] | null
  preparation_notes?: string | null
  
  // Enhanced fields
  alternative_names?: string[] | null
  tags?: string[] | null
  density?: number | null
  melting_point_celsius?: number | null
  hardness_hb?: number | null
  hardness_hrc?: number | null
  hardness_hv?: number | null
  tensile_strength_mpa?: number | null
  yield_strength_mpa?: number | null
  material_type?: string | null
  hardness_category?: 'soft' | 'medium' | 'hard' | 'very-hard' | null
  work_hardening?: boolean | null
  magnetic?: boolean | null
  corrosion_resistance?: 'low' | 'medium' | 'high' | 'excellent' | null
  recommended_grinding_sequence?: string[] | null
  recommended_polishing_sequence?: string[] | null
  sectioning_notes?: string | null
  mounting_notes?: string | null
  grinding_notes?: string | null
  polishing_notes?: string | null
  etching_notes?: string | null
  microstructure_image_url?: string | null
  material_image_url?: string | null
  astm_standards?: string[] | null
  iso_standards?: string[] | null
  related_guide_slugs?: string[] | null
  related_material_ids?: string[] | null
  similar_materials?: string[] | null
  status?: 'draft' | 'published' | 'archived' | null
  featured?: boolean | null
  sort_order?: number | null
  detailed_description?: string | null
  applications?: string[] | null
  typical_uses?: string[] | null
  annealing_temperature_celsius?: number | null
  solution_treatment_temp_celsius?: number | null
  aging_temperature_celsius?: number | null
  
  // Time estimates and difficulty (for metallographers)
  preparation_difficulty?: 'easy' | 'medium' | 'hard' | 'expert' | null
  estimated_sectioning_time_minutes?: number | null
  estimated_mounting_time_minutes?: number | null
  estimated_grinding_time_minutes?: number | null
  estimated_polishing_time_minutes?: number | null
  estimated_etching_time_minutes?: number | null
  total_preparation_time_minutes?: number | null
  
  // Troubleshooting and common issues
  common_issues?: string[] | null
  troubleshooting_notes?: string | null
  success_criteria?: string | null
  quality_indicators?: string[] | null
  
  // Material grades and variants
  material_grade?: string | null
  temper_condition?: string | null
  parent_material_id?: string | null
  
  // Enhanced images
  microstructure_images?: any | null // JSONB array of {url, description, magnification, etchant_used}
  preparation_step_images?: any | null // JSONB object with step images
  
  created_at?: string
  updated_at?: string
}

/**
 * The fields browser features need (materials list, global search, tooltips,
 * builder). The full records are ~10x larger, so they stay on the server.
 */
export type MaterialSummary = Pick<
  Material,
  | 'id'
  | 'name'
  | 'slug'
  | 'category'
  | 'hardness'
  | 'composition'
  | 'microstructure'
  | 'alternative_names'
  | 'special_notes'
  | 'hardness_category'
  | 'hardness_hrc'
  | 'recommended_grinding_sequence'
  | 'recommended_polishing_sequence'
>

export interface Standard {
  id: string
  standard: string
  title: string
  description: string
  slug?: string | null
  category: string
  tags?: string[] | null
  organization?: string | null
  scope?: string | null
  key_procedures?: string[] | null
  applicable_materials?: string[] | null
  related_topics?: string[] | null
  official_url?: string | null
  purchase_url?: string | null
  related_standard_ids?: string[] | null
  related_guide_slugs?: string[] | null
  status?: 'draft' | 'published' | 'archived' | null
  featured?: boolean | null
  sort_order?: number | null
  created_at?: string
  updated_at?: string
}
