import {
  createSettings,
  getSettingsByUserId,
  saveSettings,
} from "@/lib/db/queries";
import { authGuard } from "@/lib/guards/auth.guard";

export async function GET(request: Request) {
  const session: any = await authGuard(request);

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

export async function PATCH(request: Request) {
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

  const session: any = await authGuard(request);
  if (!session || !session.user) {
    return new Response("Unauthorized", { status: 401 });
  }

  const settingWithUser = await getSettingsByUserId(session.user.id || "");

  const setting = settingWithUser[0];

  if (setting.userId !== session.user.id) {
    return new Response("Unauthorized", { status: 401 });
  }

  try {
    await saveSettings({
      userId: session.user.id,
      darkMode: darkMode ?? setting.darkMode,
      tone: tone ?? setting.tone,
      length: length ?? setting.length,
      technique: technique ?? setting.technique,
    });
  } catch (error) {
    return new Response("Failed to save settings", { status: 500 });
  }

  const newSetting = {
    userId: session.user.id,
    darkMode: darkMode ?? setting.darkMode,
    tone: tone ?? setting.tone,
    length: length ?? setting.length,
    technique: technique ?? setting.technique,
  };

  return Response.json(newSetting, { status: 200 });
}
