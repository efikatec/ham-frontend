import axios from "axios";
import {
  type IRigDictionary,
  RigDictionarySchema,
} from "#lib/models/rig.model.ts";

export function getUrl(forWs: boolean) {
  const serverHostName = window.location.hostname;
  const serverProtocol = window.location.protocol;
  const serverPort = window.location.port;
  const isInDebug = import.meta.env.DEV;

  const hostName = isInDebug ? "localhost" : serverHostName;
  const protocol = (forWs ? "ws" : "http").concat(
    serverProtocol === "https:" ? "s" : "",
  );
  const port = isInDebug ? 4321 : serverPort;

  return `${protocol}://${hostName}:${port}/api`;
}

export async function fetchRigList(): Promise<IRigDictionary> {
  const url = `${getUrl(false)}/rigs`;
  try {
    const response = await axios.get(url);
    const rc = RigDictionarySchema.parse(response.data);

    return rc;
  } catch (e) {
    console.log(e);
    throw e;
  }
}
