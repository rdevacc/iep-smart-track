import { supabase }
from '../lib/supabase';

export async function uploadPdf(
  fileName: string,
  blob: Blob
): Promise<string> {

  const { error } =
    await supabase.storage
      .from('reports')
      .upload(
        fileName,
        blob,
        {
          upsert: true,
          contentType:
            'application/pdf'
        }
      );

  if (error) {
    throw error;
  }

  const { data } =
    supabase.storage
      .from('reports')
      .getPublicUrl(
        fileName
      );

  return data.publicUrl;

}