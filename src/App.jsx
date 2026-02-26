import { Cloudinary } from "@cloudinary/url-gen";
import { auto, fill } from "@cloudinary/url-gen/actions/resize";
import { autoGravity } from "@cloudinary/url-gen/qualifiers/gravity";
import { AdvancedImage, AdvancedVideo } from "@cloudinary/react";

const App = () => {
  const cld = new Cloudinary({ cloud: { cloudName: "dubxel2cg" } });
  const myVid = cld
    .video("samples/dance-2")
    .format("auto")
    .quality("auto")
    .resize(fill().width(500).height(500));

  return <AdvancedVideo cldVid={myVid} controls />;
};

export default App;
