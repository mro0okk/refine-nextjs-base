"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

interface EthereumProvider {
  request: (args: { method: string }) => Promise<unknown>;
}

async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return [...new Uint8Array(buf)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function aesRoundTrip(text: string): Promise<string> {
  const key = await crypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    true,
    ["encrypt", "decrypt"],
  );
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const cipher = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    new TextEncoder().encode(text),
  );
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, cipher);
  return new TextDecoder().decode(plain);
}

export function CryptoDemo() {
  const [text, setText] = useState("hello world");
  const [digest, setDigest] = useState("");
  const [roundTrip, setRoundTrip] = useState("");
  const [address, setAddress] = useState<string | null>(null);
  const [walletError, setWalletError] = useState<string | null>(null);

  const connectWallet = async () => {
    setWalletError(null);
    const eth = (window as unknown as { ethereum?: EthereumProvider }).ethereum;
    if (!eth) {
      setWalletError("No wallet extension detected.");
      return;
    }
    try {
      const accounts = (await eth.request({
        method: "eth_requestAccounts",
      })) as string[];
      setAddress(accounts[0] ?? null);
    } catch {
      setWalletError("Connection rejected.");
    }
  };

  return (
    <Tabs defaultValue="subtle" className="max-w-xl">
      <TabsList>
        <TabsTrigger value="subtle">Web Crypto</TabsTrigger>
        <TabsTrigger value="wallet">Wallet</TabsTrigger>
      </TabsList>

      <TabsContent value="subtle" className="space-y-3 pt-3">
        <Input value={text} onChange={(e) => setText(e.target.value)} />
        <div className="flex flex-wrap gap-2">
          <Button onClick={async () => setDigest(await sha256(text))}>
            SHA-256
          </Button>
          <Button
            variant="outline"
            onClick={async () => setRoundTrip(await aesRoundTrip(text))}
          >
            AES-GCM round-trip
          </Button>
        </div>
        {digest && (
          <p className="break-all text-xs">
            <span className="font-medium">digest:</span> {digest}
          </p>
        )}
        {roundTrip && (
          <p className="text-xs">
            <span className="font-medium">decrypted:</span> {roundTrip}
          </p>
        )}
      </TabsContent>

      <TabsContent value="wallet" className="space-y-3 pt-3">
        <Button onClick={connectWallet}>Connect wallet</Button>
        {address && <p className="break-all text-xs">{address}</p>}
        {walletError && (
          <p className="text-sm text-destructive">{walletError}</p>
        )}
      </TabsContent>
    </Tabs>
  );
}
