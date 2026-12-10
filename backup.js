
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

window.saveBackupFile = async function(name, blob) {
  const base64 = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });

  const saved = await Filesystem.writeFile({
    path: name,
    data: base64,
    directory: Directory.Cache
  });

  await Share.share({
    title: 'Backup fotovoltaico',
    text: 'Copia di sicurezza dei dati',
    url: saved.uri,
    dialogTitle: 'Salva backup'
  });
};
