"use client";

import { FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAppState } from "@/hooks/use-app-state";

export function AuthModal() {
  const {
    authDialogOpen,
    setAuthDialogOpen,
    signInWithGoogle,
    signInWithPassword,
    signUpWithPassword,
  } = useAppState();

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = signInWithPassword(loginEmail, loginPassword);
    if (!result.success) {
      setError(result.message ?? "Unable to sign in.");
      return;
    }

    setError(null);
    setLoginPassword("");
  };

  const handleSignup = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = signUpWithPassword(signupName, signupEmail, signupPassword);
    if (!result.success) {
      setError(result.message ?? "Unable to create account.");
      return;
    }

    setError(null);
    setSignupPassword("");
  };

  return (
    <Dialog open={authDialogOpen} onOpenChange={setAuthDialogOpen}>
      <DialogContent className="sm:max-w-md border-neutral-200 bg-[#f8f5f0]">
        <DialogHeader>
          <DialogTitle className="text-3xl">Welcome to Thryft</DialogTitle>
          <DialogDescription>
            Sign in or create an account to save swipes, wardrobe edits, and
            personalized looks.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="login" className="gap-4">
          <TabsList className="w-full bg-white">
            <TabsTrigger value="login">Log In</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <form onSubmit={handleLogin} className="space-y-3">
              <Input
                value={loginEmail}
                onChange={(event) => setLoginEmail(event.target.value)}
                type="email"
                placeholder="Email"
                className="bg-white"
              />
              <Input
                value={loginPassword}
                onChange={(event) => setLoginPassword(event.target.value)}
                type="password"
                placeholder="Password"
                className="bg-white"
              />
              <Button type="submit" className="h-9 w-full rounded-full">
                Log In
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="signup">
            <form onSubmit={handleSignup} className="space-y-3">
              <Input
                value={signupName}
                onChange={(event) => setSignupName(event.target.value)}
                type="text"
                placeholder="Full name"
                className="bg-white"
              />
              <Input
                value={signupEmail}
                onChange={(event) => setSignupEmail(event.target.value)}
                type="email"
                placeholder="Email"
                className="bg-white"
              />
              <Input
                value={signupPassword}
                onChange={(event) => setSignupPassword(event.target.value)}
                type="password"
                placeholder="Password (min 6 chars)"
                className="bg-white"
              />
              <Button type="submit" className="h-9 w-full rounded-full">
                Create Account
              </Button>
            </form>
          </TabsContent>
        </Tabs>

        <div className="space-y-3">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-neutral-300" />
            </div>
            <div className="relative flex justify-center text-xs uppercase tracking-[0.2em] text-neutral-500">
              <span className="bg-[#f8f5f0] px-2">or</span>
            </div>
          </div>

          <Button
            variant="outline"
            className="h-9 w-full rounded-full border-neutral-300 bg-white"
            onClick={() => {
              setError(null);
              signInWithGoogle();
            }}
          >
            Continue with Google
          </Button>
        </div>

        {error ? <p className="text-sm text-rose-600">{error}</p> : null}
      </DialogContent>
    </Dialog>
  );
}
