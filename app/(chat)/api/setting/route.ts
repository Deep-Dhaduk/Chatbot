import { auth } from "@/app/(auth)/auth";
import {
  createSettings,
  getSettingsById,
  getSettingsByUserId,
  saveSettings,
} from "@/lib/db/queries";

export async function GET() {
  const session = await auth();

  if (!session || !session.user) {
    return new Response("Unauthorized", { status: 401 });
  }

  const settingWithUser = await getSettingsByUserId(session.user.id || "");

  const setting = settingWithUser[0];

  if (!setting && session.user.id) {
    const newSetting = await createSettings({
      userId: session.user.id,
    });
    return Response.json({ setting: newSetting }, { status: 200 });
  }
  return Response.json({ setting }, { status: 200 });
}
// expose  
export async function PATCH(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  const {
    darkMode,
    tone,
    length,
    technique,
  }: {
    darkMode?: boolean;
    tone?: string;
    length?: string;
    technique?: string;
  } = await request.json();

  if (!id) {
    return new Response("Missing id", { status: 400 });
  }

  const session = await auth();

  if (!session || !session.user) {
    return new Response("Unauthorized", { status: 401 });
  }

  const settings = await getSettingsById({ id });

  const [setting] = settings;

  if (setting.userId !== session.user.id) {
    return new Response("Unauthorized", { status: 401 });
  }

  const newSetting = await saveSettings({
    userId: session.user.id,
    darkMode: darkMode ?? setting.darkMode,
    tone: tone ?? setting.tone,
    length: length ?? setting.length,
    technique: technique ?? setting.technique,
  });
  return Response.json(newSetting, { status: 200 });
}
