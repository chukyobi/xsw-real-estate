"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Building2, Eye, EyeOff, ArrowLeft, ArrowRight, Check, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Checkbox } from "@/components/ui/checkbox"

// Define a single comprehensive schema for all steps
const formSchema = z
  .object({
    // Step 1: Email and Password
    email: z.string().email({
      message: "Please enter a valid email address.",
    }),
    password: z
      .string()
      .min(8, {
        message: "Password must be at least 8 characters.",
      })
      .regex(/[A-Z]/, {
        message: "Password must contain at least one uppercase letter.",
      })
      .regex(/[a-z]/, {
        message: "Password must contain at least one lowercase letter.",
      })
      .regex(/[0-9]/, {
        message: "Password must contain at least one number.",
      })
      .regex(/[^A-Za-z0-9]/, {
        message: "Password must contain at least one special character.",
      }),
    confirmPassword: z.string(),

    // Step 2: Personal Information
    firstName: z.string().min(2, {
      message: "First name must be at least 2 characters.",
    }),
    lastName: z.string().min(2, {
      message: "Last name must be at least 2 characters.",
    }),
    phone: z.string().min(10, {
      message: "Please enter a valid phone number.",
    }),
    address: z.string().min(5, {
      message: "Please enter your address.",
    }),

    // Step 3: Referral and Terms
    agentCode: z.string().optional(),
    termsAccepted: z.boolean().refine((val) => val === true, {
      message: "You must accept the terms and conditions.",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  })

export function MultiStepAgentRegister() {
  const [step, setStep] = useState(1)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  // Form for all steps
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
      firstName: "",
      lastName: "",
      phone: "",
      address: "",
      agentCode: "",
      termsAccepted: false,
    },
    mode: "onChange",
  })

  // Watch password for validation indicators
  const password = form.watch("password")

  // Password validation states
  const [validations, setValidations] = useState({
    minLength: false,
    hasUppercase: false,
    hasLowercase: false,
    hasNumber: false,
    hasSpecial: false,
  })

  // Update password validations
  useEffect(() => {
    setValidations({
      minLength: password.length >= 8,
      hasUppercase: /[A-Z]/.test(password),
      hasLowercase: /[a-z]/.test(password),
      hasNumber: /[0-9]/.test(password),
      hasSpecial: /[^A-Za-z0-9]/.test(password),
    })
  }, [password])

  // Handle next step
  const handleNext = async () => {
    let isValid = false

    if (step === 1) {
      isValid = await form.trigger(["email", "password", "confirmPassword"])
    } else if (step === 2) {
      isValid = await form.trigger(["firstName", "lastName", "phone", "address"])
    }

    if (isValid) {
      setStep(step + 1)
    }
  }

  // Handle previous step
  const handlePrevious = () => {
    setStep(step - 1)
  }

  // Handle form submission
  function onSubmit(values: z.infer<typeof formSchema>) {
    // This would be replaced with actual registration logic
    console.log(values)
  }

  return (
    <div className="w-full max-w-md px-4">
      <Card className="overflow-hidden border-none shadow-lg">
        <CardHeader className="space-y-1 bg-white pb-6 pt-8 dark:bg-gray-950">
          <div className="flex items-center justify-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <Building2 className="h-5 w-5 text-primary" />
            </div>
          </div>
          <CardTitle className="text-center text-2xl font-semibold">Create an account</CardTitle>
          <CardDescription className="text-center">
            {step === 1 && "Enter your email and create a password"}
            {step === 2 && "Tell us about yourself"}
            {step === 3 && "Almost there! Just a few more details"}
          </CardDescription>

          {/* Step indicator */}
          <div className="mt-4 flex justify-center">
            <div className="flex items-center">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full ${step >= 1 ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}
              >
                1
              </div>
              <div className={`h-1 w-8 ${step > 1 ? "bg-primary" : "bg-muted"}`}></div>
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full ${step >= 2 ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}
              >
                2
              </div>
              <div className={`h-1 w-8 ${step > 2 ? "bg-primary" : "bg-muted"}`}></div>
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full ${step >= 3 ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}
              >
                3
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6 bg-white px-6 pt-6 dark:bg-gray-950">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input placeholder="name@example.com" className="h-11 rounded-lg" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Password</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Input
                                type={showPassword ? "text" : "password"}
                                placeholder="••••••••"
                                className="h-11 rounded-lg pr-10"
                                {...field}
                              />
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="absolute right-0 top-0 h-full px-3 py-2 text-muted-foreground"
                                onClick={() => setShowPassword(!showPassword)}
                              >
                                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                <span className="sr-only">{showPassword ? "Hide password" : "Show password"}</span>
                              </Button>
                            </div>
                          </FormControl>
                          <FormMessage />

                          {/* Password validation indicators */}
                          <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                            <div
                              className={`flex items-center gap-1 ${validations.minLength ? "text-green-600" : "text-muted-foreground"}`}
                            >
                              {validations.minLength ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                              <span>At least 8 characters</span>
                            </div>
                            <div
                              className={`flex items-center gap-1 ${validations.hasUppercase ? "text-green-600" : "text-muted-foreground"}`}
                            >
                              {validations.hasUppercase ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                              <span>Uppercase letter</span>
                            </div>
                            <div
                              className={`flex items-center gap-1 ${validations.hasLowercase ? "text-green-600" : "text-muted-foreground"}`}
                            >
                              {validations.hasLowercase ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                              <span>Lowercase letter</span>
                            </div>
                            <div
                              className={`flex items-center gap-1 ${validations.hasNumber ? "text-green-600" : "text-muted-foreground"}`}
                            >
                              {validations.hasNumber ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                              <span>Number</span>
                            </div>
                            <div
                              className={`flex items-center gap-1 ${validations.hasSpecial ? "text-green-600" : "text-muted-foreground"}`}
                            >
                              {validations.hasSpecial ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                              <span>Special character</span>
                            </div>
                          </div>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="confirmPassword"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Confirm Password</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Input
                                type={showConfirmPassword ? "text" : "password"}
                                placeholder="••••••••"
                                className="h-11 rounded-lg pr-10"
                                {...field}
                              />
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="absolute right-0 top-0 h-full px-3 py-2 text-muted-foreground"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              >
                                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                <span className="sr-only">
                                  {showConfirmPassword ? "Hide password" : "Show password"}
                                </span>
                              </Button>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="button" className="h-11 w-full rounded-lg" onClick={handleNext}>
                      Continue
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First Name</FormLabel>
                            <FormControl>
                              <Input placeholder="John" className="h-11 rounded-lg" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Last Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Doe" className="h-11 rounded-lg" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>WhatsApp Number</FormLabel>
                          <FormControl>
                            <Input placeholder="+234 800 000 0000" className="h-11 rounded-lg" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Address</FormLabel>
                          <FormControl>
                            <Input placeholder="Your address" className="h-11 rounded-lg" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="flex gap-4">
                      <Button
                        type="button"
                        variant="outline"
                        className="h-11 w-full rounded-lg"
                        onClick={handlePrevious}
                      >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back
                      </Button>
                      <Button type="button" className="h-11 w-full rounded-lg" onClick={handleNext}>
                        Continue
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <FormField
                      control={form.control}
                      name="agentCode"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Upliner's Agent Code (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="AG12345" className="h-11 rounded-lg" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="termsAccepted"
                      render={({ field }) => (
                        <FormItem className="flex items-start space-x-2 space-y-0">
                          <FormControl>
                            <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel className="text-sm font-medium leading-none cursor-pointer">
                              I accept the{" "}
                              <Link href="/terms" className="text-primary underline-offset-4 hover:underline">
                                terms and conditions
                              </Link>
                            </FormLabel>
                          </div>
                        </FormItem>
                      )}
                    />
                    <div className="flex gap-4">
                      <Button
                        type="button"
                        variant="outline"
                        className="h-11 w-full rounded-lg"
                        onClick={handlePrevious}
                      >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back
                      </Button>
                      <Button type="submit" className="h-11 w-full rounded-lg">
                        Create account
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Form>
        </CardContent>

        <CardFooter className="bg-white px-6 pb-8 pt-2 dark:bg-gray-950">
          <div className="text-sm text-center w-full text-muted-foreground">
            Already have an account?{" "}
            <Link href="/auth/login" className="font-medium text-primary hover:underline">
              Sign in
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
