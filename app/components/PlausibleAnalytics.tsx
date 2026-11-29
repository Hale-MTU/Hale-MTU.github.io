import { referrerParam } from '@/lib/referrer'

const scriptSrc = 'https://plausible.io/js/pa-mQlcJwby1ZZcghxfwjsCX.js'

/** Queues calls made before the script arrives, as in Plausible's own snippet. */
const queueScript =
  'window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};'

/**
 * Takes a referrer carried by a redirect out of the address, so a copied link
 * does not credit it again, and reports it in place of the redirecting page.
 * Runs before hydration, so Next.js only ever sees the clean address.
 */
const initScript = `(function(){
var url=new URL(location.href),referrer=url.searchParams.get('${referrerParam}');
window.landingReferrer=referrer;
if(referrer!==null){url.searchParams.delete('${referrerParam}');history.replaceState(history.state,'',url)}
plausible.init(referrer?{transformRequest:function(payload){payload.r=referrer;return payload}}:{})
})()`

/**
 * Plausible's snippet for hale.ngo, for the `<head>`. The script counts
 * client-side navigation by itself and ignores localhost.
 */
export function PlausibleAnalytics() {
  return (
    <>
      <script async src={scriptSrc} />
      <script dangerouslySetInnerHTML={{ __html: queueScript + initScript }} />
    </>
  )
}
