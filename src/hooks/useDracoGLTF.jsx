import { useLoader } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader";

// Shared DRACO loader instance (singleton-like)
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath("/draco/");

const customLoader = new GLTFLoader();
customLoader.setDRACOLoader(dracoLoader);

export function useDracoGLTF(path) {
  return useLoader(GLTFLoader, path, (loader) => {
    loader.setDRACOLoader(dracoLoader);
  });
}

// ✅ Preload function
useDracoGLTF.preload = (path) => {
  useLoader.preload(GLTFLoader, path, (loader) => {
    loader.setDRACOLoader(dracoLoader);
  });
};
