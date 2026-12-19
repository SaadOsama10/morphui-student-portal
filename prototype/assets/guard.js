/* Loaded in <head> of every hub page: no demo session in this browser → go to sign-in, keeping the page as ?next=.
   Also runs when a page is restored from the back/forward cache, so Back after sign-out never shows hub pages. */
(function () {
  function check() {
    var a = null; try { a = JSON.parse(localStorage.getItem("studentHubB_auth")); } catch (e) {}
    if (!a || !a.signedIn) {
      var here = (location.pathname.split("/").pop() || "index.html") + location.search + location.hash;
      location.replace("signin.html?next=" + encodeURIComponent(here));
      return false;
    }
    return true;
  }
  check();
  window.addEventListener("pageshow", function (e) { if (e.persisted) check(); });
})();
