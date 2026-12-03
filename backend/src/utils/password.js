
const encoder = new TextEncoder();

const ITERATIONS = 100000;

export const hashPassword = async (password) => {
  const salt = crypto.getRandomValues(new Uint8Array(16));

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );

  const hash = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt,
      iterations: ITERATIONS,
      hash: "SHA-256",
    },
    key,
    256
  );

  const saltBase64 = btoa(
    String.fromCharCode(...salt)
  );

  const hashBase64 = btoa(
    String.fromCharCode(...new Uint8Array(hash))
  );

  return `pbkdf2$${ITERATIONS}$${saltBase64}$${hashBase64}`;
};

export const verifyPassword = async (password, storedHash) => {
  try {
    const [algorithm, iterations, saltBase64, hashBase64] =
      storedHash.split("$");

    if (algorithm !== "pbkdf2") return false;

    const salt = Uint8Array.from(
      atob(saltBase64),
      (char) => char.charCodeAt(0)
    );

    const expectedHash = Uint8Array.from(
      atob(hashBase64),
      (char) => char.charCodeAt(0)
    );

    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(password),
      "PBKDF2",
      false,
      ["deriveBits"]
    );

    const actualHash = new Uint8Array(
      await crypto.subtle.deriveBits(
        {
          name: "PBKDF2",
          salt,
          iterations: Number(iterations),
          hash: "SHA-256",
        },
        key,
        256
      )
    );

    if (actualHash.length !== expectedHash.length) return false;

    return actualHash.every(
      (byte, index) => byte === expectedHash[index]
    );
  } catch {
    return false;
  }
};
