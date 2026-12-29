"use client"

import * as React from "react"
import type { Mode, ThemeState } from "@/lib/theme-generator/data"
import { previewVars } from "@/lib/theme-generator/generate"
import registry from "@/registry-react.json"
import { Avatar, AvatarFallback, AvatarGroup } from "@/registry/react/avatar"
import { Badge } from "@/registry/react/badge"
import { Button } from "@/registry/react/button"
import { Card, CardContent, CardHeader } from "@/registry/react/card"
import { Checkbox } from "@/registry/react/checkbox"
import { Field, FieldLabel } from "@/registry/react/field"
import { Input } from "@/registry/react/input"
import { Progress } from "@/registry/react/progress"
import { RadioGroup, RadioGroupItem } from "@/registry/react/radio-group"
import { Select } from "@/registry/react/select"
import { Slider } from "@/registry/react/slider"
import { Switch } from "@/registry/react/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/react/tabs"
import { Textarea } from "@/registry/react/textarea"
import { AttachmentsCard } from "../landing/cards/attachments-card"
import { ConversationCard } from "../landing/cards/conversation-card"
import { ControlsCard } from "../landing/cards/controls-card"
import { FeedbackCard } from "../landing/cards/feedback-card"
import { LoginCard } from "../landing/cards/login-card"
import { MenuCard } from "../landing/cards/menu-card"
import { PayoutCard } from "../landing/cards/payout-card"
import { SignupCard } from "../landing/cards/signup-card"
import { RegistryPreview } from "../landing/registry-preview"

const registryItems = [
  ...new Map(registry.items.map((item) => [item.name, item] as const)).values(),
]

type ShowcaseIconName =
  "showcase" | "cooking" | "dining" | "nightlight" | "focus" | "all" | "check"

function ShowcaseIcon({
  name,
  ...props
}: React.SVGProps<SVGSVGElement> & { name: ShowcaseIconName }) {
  const paths: Record<ShowcaseIconName, React.ReactNode> = {
    showcase: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M9 9v11" />
      </>
    ),
    cooking: (
      <>
        <path d="M5 10h14v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-6Z" />
        <path d="M3 12h2M19 12h2M9 6c0-1 1-1 1-2M13 6c0-1 1-1 1-2M17 6c0-1 1-1 1-2" />
      </>
    ),
    dining: (
      <>
        <path d="M6 3v7M3 3v4a3 3 0 0 0 6 0V3M6 10v11" />
        <path d="M18 3c-3 2-4 5-4 8h4V3ZM18 11v10" />
      </>
    ),
    nightlight: (
      <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />
    ),
    focus: (
      <>
        <circle cx="12" cy="12" radius="8" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2" />
      </>
    ),
    all: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {paths[name]}
    </svg>
  )
}

function CookingArt() {
  return (
    <svg className="tg-cooking-art" viewBox="0 0 320 220" aria-hidden="true">
      <circle className="tg-art-orbit" cx="160" cy="112" r="88" />
      <path
        className="tg-art-steam"
        d="M118 62c-12-14 12-18 0-34M151 58c-12-14 12-18 0-34M184 62c-12-14 12-18 0-34"
      />
      <path className="tg-art-utensil" d="M72 104H40v28h32M248 104h32v28h-32" />
      <rect
        className="tg-art-pot"
        x="62"
        y="88"
        width="196"
        height="86"
        rx="30"
      />
      <ellipse className="tg-art-rim" cx="160" cy="91" rx="98" ry="20" />
      <ellipse className="tg-art-soup" cx="160" cy="92" rx="82" ry="13" />
      <g className="tg-art-ingredients">
        <circle cx="123" cy="89" r="7" />
        <circle cx="151" cy="96" r="6" />
        <circle cx="183" cy="87" r="7" />
        <circle cx="207" cy="96" r="5" />
        <path d="M137 85c10-9 17-5 18 2-9 5-15 4-18-2ZM194 83c-8-8-15-4-15 3 8 4 13 3 15-3Z" />
      </g>
      <path className="tg-art-base" d="M86 200h148" />
    </svg>
  )
}

const ingredients = [
  { id: "oil", label: "Extra-virgin olive oil", amount: "2 tbsp" },
  { id: "garlic", label: "Garlic", amount: "3 cloves" },
  { id: "tomatoes", label: "Cherry tomatoes", amount: "1 cup" },
  { id: "basil", label: "Fresh basil", amount: "8 leaves" },
  { id: "pasta", label: "Rigatoni", amount: "320 g" },
]

function CookingScene() {
  const id = React.useId()
  const [servings, setServings] = React.useState(4)
  const [checked, setChecked] = React.useState(() => new Set(["oil", "garlic"]))
  const [cooking, setCooking] = React.useState(false)
  const progress = Math.round((checked.size / ingredients.length) * 100)

  const toggleIngredient = (ingredient: string, value: boolean) => {
    setChecked((current) => {
      const next = new Set(current)
      if (value) next.add(ingredient)
      else next.delete(ingredient)
      return next
    })
  }

  return (
    <section className="tg-scene-card" aria-labelledby={`${id}-title`}>
      <Card>
        <CardHeader className="tg-scene-card-header">
          <div>
            <div className="tg-scene-eyebrow">
              <Badge variant="secondary" size="sm">
                Weeknight dinner
              </Badge>
              <span>25 min</span>
              <span>Easy</span>
            </div>
            <h3 className="np-card-title" id={`${id}-title`}>
              Kitchen Island
            </h3>
            <p className="np-card-description">
              A bright, simple pasta that brings everyone to the table.
            </p>
          </div>
          <div className="tg-serving-count">
            <strong>{servings}</strong>
            <span>servings</span>
          </div>
        </CardHeader>

        <CardContent className="tg-cooking-layout">
          <div className="tg-scene-visual tg-cooking-visual">
            <CookingArt />
            <div className="tg-visual-caption">
              <span>Tonight&apos;s special</span>
              <strong>Tomato basil rigatoni</strong>
            </div>
          </div>

          <div className="tg-scene-controls">
            <fieldset className="tg-ingredient-list">
              <legend>Ingredients</legend>
              {ingredients.map((ingredient) => {
                const inputId = `${id}-${ingredient.id}`
                return (
                  <label
                    className="tg-ingredient"
                    key={ingredient.id}
                    htmlFor={inputId}
                  >
                    <Checkbox
                      id={inputId}
                      checked={checked.has(ingredient.id)}
                      onCheckedChange={(value) =>
                        toggleIngredient(ingredient.id, value)
                      }
                    />
                    <span>{ingredient.label}</span>
                    <small>{ingredient.amount}</small>
                  </label>
                )
              })}
            </fieldset>

            <div className="tg-scene-field">
              <div className="tg-scene-label-row">
                <label htmlFor={`${id}-servings`}>Servings</label>
                <output htmlFor={`${id}-servings`}>{servings}</output>
              </div>
              <Slider
                id={`${id}-servings`}
                min={1}
                max={8}
                step={1}
                value={[servings]}
                onValueChange={(value) =>
                  setServings(Array.isArray(value) ? value[0] : value)
                }
                aria-label="Number of servings"
              />
            </div>

            <div className="tg-scene-field">
              <div className="tg-scene-label-row">
                <span>Prep progress</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} aria-label="Ingredients checked" />
            </div>

            <div className="tg-scene-field">
              <label htmlFor={`${id}-note`}>Chef&apos;s note</label>
              <Textarea
                id={`${id}-note`}
                placeholder="Add a personal touch…"
                rows={2}
              />
            </div>

            <div className="tg-scene-actions">
              <Button
                type="button"
                aria-pressed={cooking}
                onClick={() => setCooking((value) => !value)}
              >
                <ShowcaseIcon name={cooking ? "check" : "cooking"} />
                {cooking ? "Ready to cook" : "Start cooking"}
              </Button>
              <span role="status">
                {cooking
                  ? "Ingredients checked. Your kitchen is ready."
                  : `${checked.size} of ${ingredients.length} ingredients checked.`}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}

function DiningArt() {
  return (
    <svg className="tg-dining-art" viewBox="0 0 320 220" aria-hidden="true">
      <circle className="tg-art-orbit" cx="160" cy="110" r="88" />
      <circle className="tg-art-table" cx="160" cy="110" r="70" />
      <circle className="tg-art-plate-outer" cx="160" cy="110" r="49" />
      <circle className="tg-art-plate-inner" cx="160" cy="110" r="34" />
      <path
        className="tg-art-food"
        d="M135 105c14-19 37-18 49 1-11 18-36 22-49-1ZM145 101c8-8 18-7 24 0-7 9-17 10-24 0Z"
      />
      <g className="tg-art-cutlery">
        <path d="M69 70v38M69 108v43M61 70v19a8 8 0 0 0 16 0V70" />
        <path d="M251 70c-13 8-17 22-17 38h17v43M251 70v38" />
      </g>
      <path
        className="tg-art-glass"
        d="M224 48h25l-3 29c-1 9-18 9-19 0l-3-29ZM236 86v29M226 115h20"
      />
    </svg>
  )
}

function DiningScene() {
  const id = React.useId()
  const [reserved, setReserved] = React.useState(false)
  const [guests, setGuests] = React.useState("2")
  const [seating, setSeating] = React.useState("window")
  const [note, setNote] = React.useState("")

  return (
    <section className="tg-scene-card" aria-labelledby={`${id}-title`}>
      <Card>
        <CardHeader className="tg-scene-card-header">
          <div>
            <div className="tg-scene-eyebrow">
              <Badge variant={reserved ? "success" : "secondary"} size="sm">
                {reserved ? "Reservation held" : "Reservations"}
              </Badge>
              <span>Open until 10 PM</span>
            </div>
            <h3 className="np-card-title" id={`${id}-title`}>
              A table for two
            </h3>
            <p className="np-card-description">
              Seasonal plates, warm light, and a seat worth staying for.
            </p>
          </div>
          <AvatarGroup aria-label="Your dining party">
            <Avatar size="sm">
              <AvatarFallback>YOU</AvatarFallback>
            </Avatar>
            <Avatar size="sm">
              <AvatarFallback>+1</AvatarFallback>
            </Avatar>
          </AvatarGroup>
        </CardHeader>

        <CardContent className="tg-dining-layout">
          <div className="tg-scene-visual tg-dining-visual">
            <DiningArt />
            <div className="tg-visual-caption">
              <span>Chef&apos;s tasting menu</span>
              <strong>Five courses · 90 minutes</strong>
            </div>
          </div>

          <form
            className="tg-scene-controls"
            onSubmit={(event) => {
              event.preventDefault()
              setReserved(true)
            }}
          >
            <div className="tg-scene-field-grid">
              <div className="tg-scene-field">
                <label htmlFor={`${id}-date`}>Date</label>
                <Input id={`${id}-date`} type="date" required />
              </div>
              <div className="tg-scene-field">
                <label htmlFor={`${id}-time`}>Time</label>
                <Select
                  native
                  id={`${id}-time`}
                  defaultValue="7:00 PM"
                  aria-label="Reservation time"
                >
                  <option>5:30 PM</option>
                  <option>6:30 PM</option>
                  <option>7:00 PM</option>
                  <option>8:30 PM</option>
                </Select>
              </div>
            </div>

            <fieldset className="tg-scene-field">
              <legend>Party size</legend>
              <RadioGroup
                value={guests}
                onValueChange={setGuests}
                aria-label="Party size"
                className="tg-choice-row"
              >
                {["2", "4", "6"].map((value) => {
                  const inputId = `${id}-guests-${value}`
                  return (
                    <label
                      className="tg-choice-pill"
                      key={value}
                      htmlFor={inputId}
                    >
                      <RadioGroupItem id={inputId} value={value} />
                      <span>{value} guests</span>
                    </label>
                  )
                })}
              </RadioGroup>
            </fieldset>

            <fieldset className="tg-scene-field">
              <legend>Seating preference</legend>
              <RadioGroup
                value={seating}
                onValueChange={setSeating}
                aria-label="Seating preference"
                className="tg-choice-row"
              >
                {[
                  ["window", "Window"],
                  ["counter", "Chef's counter"],
                  ["garden", "Garden"],
                ].map(([value, label]) => {
                  const inputId = `${id}-seat-${value}`
                  return (
                    <label
                      className="tg-choice-pill"
                      key={value}
                      htmlFor={inputId}
                    >
                      <RadioGroupItem id={inputId} value={value} />
                      <span>{label}</span>
                    </label>
                  )
                })}
              </RadioGroup>
            </fieldset>

            <div className="tg-scene-field">
              <label htmlFor={`${id}-note`}>Dietary notes</label>
              <Textarea
                id={`${id}-note`}
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="Allergies or anything we should know?"
                rows={2}
              />
            </div>

            <div className="tg-scene-actions">
              <Button type="submit">
                <ShowcaseIcon name={reserved ? "check" : "dining"} />
                {reserved ? "Update reservation" : "Reserve a table"}
              </Button>
              <span role="status">
                {reserved
                  ? `A table for ${guests} is held at your selected time.`
                  : "No payment required to hold your table."}
              </span>
            </div>
          </form>
        </CardContent>
      </Card>
    </section>
  )
}

function NightlightArt() {
  return (
    <svg className="tg-nightlight-art" viewBox="0 0 320 220" aria-hidden="true">
      <circle className="tg-art-orbit" cx="160" cy="110" r="88" />
      <circle
        className="tg-night-glow tg-night-glow-warm"
        cx="160"
        cy="105"
        r="66"
      />
      <circle
        className="tg-night-glow tg-night-glow-cool"
        cx="160"
        cy="105"
        r="66"
      />
      <path
        className="tg-art-moon"
        d="M190 56a54 54 0 1 0 26 86 48 48 0 0 1-26-86Z"
      />
      <g className="tg-art-stars">
        <path d="m87 65 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6ZM224 77l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5ZM112 139l1 4 4 1-4 1-1 4-1-4-4-1 4-1 1-4Z" />
        <circle cx="205" cy="145" r="2" />
        <circle cx="82" cy="111" r="2" />
      </g>
      <path
        className="tg-art-horizon"
        d="M62 181c38-24 70-18 98 0 29-20 61-23 98 0"
      />
    </svg>
  )
}

const lightPresets = [
  { label: "Read", brightness: 85, warmth: 35 },
  { label: "Dinner", brightness: 60, warmth: 75 },
  { label: "Unwind", brightness: 30, warmth: 90 },
]

function NightlightScene() {
  const id = React.useId()
  const [enabled, setEnabled] = React.useState(true)
  const [brightness, setBrightness] = React.useState(65)
  const [warmth, setWarmth] = React.useState(60)
  const [preset, setPreset] = React.useState("Dinner")

  const choosePreset = (name: string) => {
    const next = lightPresets.find((item) => item.label === name)
    if (!next) return
    setPreset(name)
    setBrightness(next.brightness)
    setWarmth(next.warmth)
    setEnabled(true)
  }

  return (
    <section className="tg-scene-card" aria-labelledby={`${id}-title`}>
      <Card>
        <CardHeader className="tg-scene-card-header">
          <div>
            <div className="tg-scene-eyebrow">
              <Badge variant="secondary" size="sm">
                Ambience
              </Badge>
              <span>Living room</span>
            </div>
            <h3 className="np-card-title" id={`${id}-title`}>
              Nightlight
            </h3>
            <p className="np-card-description">
              Set the room from bright and focused to soft and slow.
            </p>
          </div>
          <div className="tg-lamp-state">
            <span className={enabled ? "tg-state-dot is-on" : "tg-state-dot"} />
            {enabled ? "Lights on" : "Lights off"}
          </div>
        </CardHeader>

        <CardContent className="tg-nightlight-layout">
          <div
            className="tg-scene-visual tg-nightlight-visual"
            data-off={enabled ? undefined : ""}
            style={
              {
                "--tg-brightness": brightness / 100,
                "--tg-warmth": warmth / 100,
              } as React.CSSProperties
            }
          >
            <NightlightArt />
            <div className="tg-visual-caption">
              <span>Current scene</span>
              <strong>{enabled ? preset : "Lights off"}</strong>
            </div>
          </div>

          <div className="tg-scene-controls">
            <div
              className="tg-scene-presets"
              role="group"
              aria-label="Lighting presets"
            >
              {lightPresets.map((item) => (
                <Button
                  key={item.label}
                  type="button"
                  size="sm"
                  variant={
                    preset === item.label && enabled ? "secondary" : "outline"
                  }
                  aria-pressed={preset === item.label && enabled}
                  onClick={() => choosePreset(item.label)}
                >
                  {item.label}
                </Button>
              ))}
            </div>

            <Field orientation="horizontal">
              <div>
                <FieldLabel htmlFor={`${id}-enabled`}>Room lights</FieldLabel>
                <p className="tg-field-hint">
                  Dim the scene without leaving your seat.
                </p>
              </div>
              <Switch
                id={`${id}-enabled`}
                checked={enabled}
                onCheckedChange={setEnabled}
              />
            </Field>

            <div className="tg-scene-field">
              <div className="tg-scene-label-row">
                <label htmlFor={`${id}-brightness`}>Brightness</label>
                <output htmlFor={`${id}-brightness`}>{brightness}%</output>
              </div>
              <Slider
                id={`${id}-brightness`}
                min={1}
                max={100}
                value={[brightness]}
                onValueChange={(value) =>
                  setBrightness(Array.isArray(value) ? value[0] : value)
                }
                aria-label="Light brightness"
              />
            </div>

            <div className="tg-scene-field">
              <div className="tg-scene-label-row">
                <label htmlFor={`${id}-warmth`}>Warmth</label>
                <output htmlFor={`${id}-warmth`}>{warmth}%</output>
              </div>
              <Slider
                id={`${id}-warmth`}
                min={0}
                max={100}
                value={[warmth]}
                onValueChange={(value) =>
                  setWarmth(Array.isArray(value) ? value[0] : value)
                }
                aria-label="Light warmth"
              />
              <div className="tg-range-labels">
                <span>Cool</span>
                <span>Warm</span>
              </div>
            </div>

            <p className="tg-scene-status" role="status">
              {enabled
                ? `${preset} scene · ${brightness}% brightness · ${warmth}% warmth`
                : "The room is dark. Choose a scene to turn the lights back on."}
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}

const initialTasks = [
  { id: "brief", label: "Write the project brief", done: true },
  { id: "outline", label: "Outline the first draft", done: false },
  { id: "review", label: "Review and refine", done: false },
]

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  return `${String(minutes).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`
}

function FocusScene() {
  const id = React.useId()
  const [tasks, setTasks] = React.useState(initialTasks)
  const [newTask, setNewTask] = React.useState("")
  const [minutes, setMinutes] = React.useState(25)
  const [remaining, setRemaining] = React.useState(25 * 60)
  const [running, setRunning] = React.useState(false)
  const total = minutes * 60
  const completed = tasks.filter((task) => task.done).length
  const taskProgress = Math.round((completed / tasks.length) * 100)
  const timerProgress = total ? ((total - remaining) / total) * 100 : 0

  React.useEffect(() => {
    if (!running || remaining === 0) return
    const timeout = setTimeout(() => setRemaining((value) => value - 1), 1000)
    return () => clearTimeout(timeout)
  }, [running, remaining])

  const changeDuration = (value: number) => {
    setMinutes(value)
    setRemaining(value * 60)
    setRunning(false)
  }

  const toggleTimer = () => {
    if (remaining === 0) setRemaining(total)
    setRunning((value) => !value)
  }

  const addTask = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const label = newTask.trim()
    if (!label) return
    setTasks((current) => [
      ...current,
      { id: `${Date.now()}`, label, done: false },
    ])
    setNewTask("")
  }

  return (
    <section className="tg-scene-card" aria-labelledby={`${id}-title`}>
      <Card>
        <CardHeader className="tg-scene-card-header">
          <div>
            <div className="tg-scene-eyebrow">
              <Badge variant="secondary" size="sm">
                Deep work
              </Badge>
              <span>{completed} tasks complete</span>
            </div>
            <h3 className="np-card-title" id={`${id}-title`}>
              Focus
            </h3>
            <p className="np-card-description">
              One quiet timer, a short list, and room to do your best work.
            </p>
          </div>
          <div className="tg-focus-mode">
            <span className={running ? "tg-state-dot is-on" : "tg-state-dot"} />
            {running ? "In session" : remaining === 0 ? "Complete" : "Ready"}
          </div>
        </CardHeader>

        <CardContent className="tg-focus-layout">
          <div className="tg-scene-visual tg-focus-visual">
            <div
              className="tg-focus-timer"
              style={
                {
                  "--tg-focus-progress": `${timerProgress}%`,
                } as React.CSSProperties
              }
            >
              <div>
                <strong>{formatTime(remaining)}</strong>
                <span>
                  {running
                    ? "Stay with it"
                    : remaining === 0
                      ? "Nice work"
                      : "Focus time"}
                </span>
              </div>
            </div>
            <div
              className="tg-duration-options"
              role="group"
              aria-label="Session length"
            >
              {[25, 50].map((value) => (
                <Button
                  key={value}
                  type="button"
                  size="sm"
                  variant={minutes === value ? "secondary" : "ghost"}
                  aria-pressed={minutes === value}
                  onClick={() => changeDuration(value)}
                >
                  {value} min
                </Button>
              ))}
            </div>
          </div>

          <div className="tg-scene-controls">
            <div className="tg-task-heading">
              <div>
                <h4>Today&apos;s focus</h4>
                <p>Keep the list small enough to finish.</p>
              </div>
              <span>{taskProgress}%</span>
            </div>
            <Progress value={taskProgress} aria-label="Tasks completed" />

            <div className="tg-task-list">
              {tasks.map((task) => {
                const inputId = `${id}-${task.id}`
                return (
                  <label
                    className={task.done ? "tg-task is-done" : "tg-task"}
                    key={task.id}
                    htmlFor={inputId}
                  >
                    <Checkbox
                      id={inputId}
                      checked={task.done}
                      onCheckedChange={(value) =>
                        setTasks((current) =>
                          current.map((item) =>
                            item.id === task.id
                              ? { ...item, done: value }
                              : item
                          )
                        )
                      }
                    />
                    <span>{task.label}</span>
                  </label>
                )
              })}
            </div>

            <form className="tg-add-task" onSubmit={addTask}>
              <label className="tg-sr-only" htmlFor={`${id}-new-task`}>
                New focus task
              </label>
              <Input
                id={`${id}-new-task`}
                value={newTask}
                onChange={(event) => setNewTask(event.target.value)}
                placeholder="Add one task…"
              />
              <Button type="submit" variant="outline">
                Add
              </Button>
            </form>

            <div className="tg-scene-actions">
              <Button
                type="button"
                aria-pressed={running}
                onClick={toggleTimer}
              >
                <ShowcaseIcon name={running ? "focus" : "check"} />
                {running
                  ? "Pause session"
                  : remaining === 0
                    ? "Start another"
                    : remaining === total
                      ? "Start focus"
                      : "Resume session"}
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setRemaining(total)
                  setRunning(false)
                }}
              >
                Reset
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}

function AllComponents() {
  const id = React.useId()
  const [query, setQuery] = React.useState("")
  const normalized = query.trim().toLocaleLowerCase()
  const items = registryItems.filter((item) =>
    `${item.name} ${item.title} ${item.description}`
      .toLocaleLowerCase()
      .includes(normalized)
  )

  return (
    <section className="tg-all-components" aria-labelledby={`${id}-title`}>
      <div className="tg-all-components-header">
        <div>
          <div className="tg-scene-eyebrow">
            <Badge variant="secondary" size="sm">
              Live registry
            </Badge>
            <span>{registryItems.length} components</span>
          </div>
          <h3 id={`${id}-title`}>All components</h3>
          <p>
            Every React registry entry, rendered with your current tokens.
            Previews load as they approach the viewport.
          </p>
        </div>
        <search className="tg-component-search" aria-label="Search components">
          <label className="tg-sr-only" htmlFor={`${id}-search`}>
            Search components
          </label>
          <Input
            id={`${id}-search`}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Find a component…"
          />
        </search>
      </div>

      {items.length ? (
        <div className="tg-component-grid">
          {items.map((item) => (
            <article className="tg-component-card" key={item.name}>
              <header>
                <div>
                  <h4>{item.title}</h4>
                  <code>{item.name}</code>
                </div>
              </header>
              <div className="tg-component-stage">
                <RegistryPreview name={item.name} />
              </div>
              <footer>
                <code>npx nepui@latest add {item.name}</code>
              </footer>
            </article>
          ))}
        </div>
      ) : (
        <div className="tg-component-empty">
          <p>No components match “{query}”.</p>
          <Button type="button" variant="outline" onClick={() => setQuery("")}>
            Clear search
          </Button>
        </div>
      )}
    </section>
  )
}

function ShowcaseScene() {
  const cards = [
    { id: "controls", content: <ControlsCard /> },
    { id: "conversation", content: <ConversationCard /> },
    { id: "menu", content: <MenuCard /> },
    { id: "signup", content: <SignupCard /> },
    { id: "attachments", content: <AttachmentsCard /> },
    { id: "feedback", content: <FeedbackCard /> },
    { id: "login", content: <LoginCard /> },
    { id: "payout", content: <PayoutCard /> },
  ]

  return (
    <div className="tg-showcase">
      {cards.map((card) => (
        <div className="tg-showcase-item" key={card.id}>
          {card.content}
        </div>
      ))}
    </div>
  )
}

export function Preview({ state, mode }: { state: ThemeState; mode: Mode }) {
  const style = React.useMemo(
    () => previewVars(state, mode) as React.CSSProperties,
    [state, mode]
  )

  return (
    <div
      className="tg-preview"
      data-mode={mode}
      role="group"
      aria-label={`Component preview, ${mode} mode`}
      style={style}
    >
      <Tabs className="tg-preview-tabs" defaultValue="cooking">
        <TabsList
          className="tg-preview-tablist"
          variant="line"
          aria-label="Preview collection"
        >
          <TabsTrigger value="showcase">
            <ShowcaseIcon name="showcase" />
            Showcase
          </TabsTrigger>
          <TabsTrigger value="cooking">
            <ShowcaseIcon name="cooking" />
            Cooking
          </TabsTrigger>
          <TabsTrigger value="dining">
            <ShowcaseIcon name="dining" />
            Dining
          </TabsTrigger>
          <TabsTrigger value="nightlight">
            <ShowcaseIcon name="nightlight" />
            Nightlight
          </TabsTrigger>
          <TabsTrigger value="focus">
            <ShowcaseIcon name="focus" />
            Focus
          </TabsTrigger>
          <TabsTrigger value="all">
            <ShowcaseIcon name="all" />
            All components
            <span className="tg-tab-count">{registryItems.length}</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="showcase">
          <div className="tg-preview-panel">
            <ShowcaseScene />
          </div>
        </TabsContent>
        <TabsContent value="cooking">
          <div className="tg-preview-panel">
            <CookingScene />
          </div>
        </TabsContent>
        <TabsContent value="dining">
          <div className="tg-preview-panel">
            <DiningScene />
          </div>
        </TabsContent>
        <TabsContent value="nightlight">
          <div className="tg-preview-panel">
            <NightlightScene />
          </div>
        </TabsContent>
        <TabsContent value="focus">
          <div className="tg-preview-panel">
            <FocusScene />
          </div>
        </TabsContent>
        <TabsContent value="all">
          <div className="tg-preview-panel">
            <AllComponents />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
