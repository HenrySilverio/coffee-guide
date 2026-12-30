// Ponte com os recursos do iPhone. O build junta este arquivo em www/native.js.
// A página (web/index.html) usa window.native quando ele existe e segue funcionando sem ele.
import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { StatusBar, Style } from '@capacitor/status-bar';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { KeepAwake } from '@capacitor-community/keep-awake';

// ids fixos: 100 = fim do preparo, 101 a 160 = etapas, 200 = cold brew
const IDS = [100, 200, ...Array.from({ length: 60 }, (_, i) => 101 + i)];
let queue = Promise.resolve();

if (Capacitor.isNativePlatform()) {
  // o topo do app é marrom nos dois temas, então o relógio fica sempre claro
  StatusBar.setStyle({ style: Style.Dark }).catch(() => {});

  window.native = {
    // Troca todos os avisos agendados pela lista nova: [{id, at (ms), body}]
    notify(list) {
      queue = queue
        .then(() => LocalNotifications.cancel({ notifications: IDS.map((id) => ({ id })) }))
        .catch(() => {})
        .then(() =>
          list.length
            ? LocalNotifications.schedule({
                notifications: list.map((n) => ({
                  id: n.id,
                  title: 'Coffee Guide',
                  body: n.body,
                  schedule: { at: new Date(n.at), allowWhileIdle: true },
                  sound: 'default',
                  foreground: false, // com o app aberto, o próprio cronômetro avisa
                })),
              })
            : null,
        )
        .catch((e) => console.warn('avisos', e));
      return queue;
    },
    haptic(kind) {
      (kind === 'end'
        ? Haptics.notification({ type: NotificationType.Success })
        : Haptics.impact({ style: ImpactStyle.Heavy })
      ).catch(() => {});
    },
    awake(on) {
      return (on ? KeepAwake.keepAwake() : KeepAwake.allowSleep()).catch(() => {});
    },
    // Grava o arquivo e abre a folha de compartilhar do sistema (Salvar em Arquivos, AirDrop...)
    async saveFile(filename, text) {
      const { uri } = await Filesystem.writeFile({
        path: filename,
        data: text,
        directory: Directory.Cache,
        encoding: Encoding.UTF8,
      });
      await Share.share({ title: filename, files: [uri] });
    },
  };
}
