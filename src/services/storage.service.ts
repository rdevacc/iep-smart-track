import { supabase } from '../lib/supabase';

export async function testUpload() {

  const file = new Blob(
    ['Hello Supabase'],
    {
      type: 'text/plain'
    }
  );

  const { data, error } =
    await supabase.storage
      .from('reports')
      .upload(
        'test.txt',
        file,
        {
          upsert: true
        }
      );

  if (error) {

    console.dir(error);

    alert(
      JSON.stringify(
        error,
        null,
        2
      )
    );

  }

  console.dir(error);

  if (error) {
    console.error(
      'ERROR MESSAGE:',
      error.message
    );

    console.error(
      'ERROR DETAILS:',
      error
    );
  }

}