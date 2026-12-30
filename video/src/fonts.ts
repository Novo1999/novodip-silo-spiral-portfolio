import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

const load = (family: string, weight: string, file: string, ext = "ttf") =>
  loadFont({ family, weight, url: staticFile(`fonts/${file}.${ext}`) });

load("Jakarta", "500", "PlusJakartaSans_500Medium");
load("Jakarta", "700", "PlusJakartaSans_700Bold");
load("Jakarta", "800", "PlusJakartaSans_800ExtraBold");
load("Bengali", "500", "NotoSansBengali_500Medium");
load("Bengali", "700", "NotoSansBengali_700Bold");
load("Inter", "500", "Inter-Medium", "otf");
load("Inter", "700", "Inter-Bold", "otf");
load("Inter", "800", "Inter-ExtraBold", "otf");
