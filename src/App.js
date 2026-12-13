
import SorryPage from "./sorry";
import ViewMessage from "./ViewMessage";
import OneTimeLink from "./OneTimeLink";

function App() {
  const params = new URLSearchParams(window.location.search);
  const token = params.get("view");

  // Recipient opens a one-time link
  if (token) {
    return <ViewMessage token={token} />;
  }

  // Creator opens the link generator at /create
  if (window.location.pathname === "/create") {
    return <OneTimeLink />;
  }

  // Your original apology website remains unchanged
  return (
    <SorryPage
      messages={[
        "please okasari purthi ga vinu.nitho matladali ane ala chesa mana cls aite matladav ane ila chesa games adukundham ani em kadhu ide nijam asala nuvu reply istav anuko le naku sudden ge iche sariki em chepalo telika ala abadham ada nenu 10 days ke chepedham anukuna nuvu serious avutav and matladav ani chepaledu and nenu chala confuse ava teliyani vala tho matladaru ga evvaru anta anukuna telsu emo anukuna sry kshaminchu 🙏 nijam ga nenu evvariki chepaledu nee gurinchi telsukundham ani kata em kadhu nee gurinchi nuve chepukunav gurthuchesko"
      ]}
    />
  );
}

export default App;
