import conf from "@/conf/conf";
import CryptoJS from "crypto-js";
import { useEffect, useState } from "react";

const iv = CryptoJS.enc.Utf8.parse(conf?.encryptionIV);
export const encryptString = (string) => {
  const encrypted = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(string), key, {
    keySize: 128 / 8,
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
  return encrypted.toString();
};

export const useDebounce = (value, debounceTime = 500) => {
  const [state, setState] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => {
      setState(value);
    }, debounceTime);
    return () => clearTimeout(id);
  }, [value, debounceTime]);
  return state;
};
