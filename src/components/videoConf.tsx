import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';

function randomID(len:any) {
  let result = '';
  if (result) return result;
  var chars = '12345qwertyuiopasdfgh67890jklmnbvcxzMNBVCZXASDQWERTYHGFUIOLKJP',
    maxPos = chars.length,
    i;
  len = len || 5;
  for (i = 0; i < len; i++) {
    result += chars.charAt(Math.floor(Math.random() * maxPos));
  }
  return result;
}

export function getUrlParams(url = window.location.href) {
  let urlStr = url.split('?')[1];
  return new URLSearchParams(urlStr);
}

const videoConf = () => {
  const roomID = getUrlParams().get('roomID') || randomID(5);

  // ✅ removed "async" (React doesn't allow async ref functions)
  let myMeeting = (element:any) => {
    const appID = 1075806475;
    const serverSecret = "554b57e4ef5d09e94100ebb35b80a46a";
    const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
      appID,
      serverSecret,
      roomID,
      randomID(5),
      randomID(5)
    );

    const zp = ZegoUIKitPrebuilt.create(kitToken);
    zp.joinRoom({
      container: element,
      sharedLinks: [
        {
          name: 'Personal link',
          url:
            window.location.protocol +
            '//' +
            window.location.host +
            window.location.pathname +
            '?roomID=' +
            roomID,
        },
      ],
      scenario: {
        mode: ZegoUIKitPrebuilt.VideoConference,
      },
    });
  };

  return (
    <div
      className="myCallContainer"
      ref={myMeeting}
      style={{ width: '100vw', height: '100vh' }}
    >
    </div>
  );
};

export default videoConf;

/*import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt'; function randomID(len:any) { let result = ''; if (result) return result; var chars = '12345qwertyuiopasdfgh67890jklmnbvcxzMNBVCZXASDQWERTYHGFUIOLKJP', maxPos = chars.length, i; len = len || 5; for (i = 0; i < len; i++) { result += chars.charAt(Math.floor(Math.random() * maxPos)); } return result; } export function getUrlParams( url = window.location.href ) { let urlStr = url.split('?')[1]; return new URLSearchParams(urlStr); } const videoConf = () => { const roomID = getUrlParams().get('roomID') || randomID(5); let myMeeting = async (element:any) => { // generate Kit Token const appID = 1075806475; const serverSecret = "554b57e4ef5d09e94100ebb35b80a46a"; const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(appID, serverSecret, roomID, randomID(5), randomID(5)); // Create instance object from Kit Token. const zp = ZegoUIKitPrebuilt.create(kitToken); // start the call zp.joinRoom({ container: element, sharedLinks: [ { name: 'Personal link', url: window.location.protocol + '//' + window.location.host + window.location.pathname + '?roomID=' + roomID, }, ], scenario: { mode: ZegoUIKitPrebuilt.VideoConference, }, }); }; return ( <div className="myCallContainer" ref={myMeeting} style={{ width: '100vw', height: '100vh' }} ></div> ) } export default videoConf*/