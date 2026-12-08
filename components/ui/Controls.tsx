import type { ComponentPropsWithRef, ReactNode } from 'react'
import styles from './Controls.module.css'

type ButtonProps = ComponentPropsWithRef<'button'> & {
  variant?: 'primary' | 'secondary' | 'ghost'
  iconOnly?: boolean
}

export function Button({
  variant = 'ghost', iconOnly, className, type = 'button', ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={className ? `${styles.button} ${className}` : styles.button}
      data-variant={variant}
      data-icon-only={iconOnly ? '' : undefined}
    />
  )
}

export function ToggleGroup({ className, ...props }: ComponentPropsWithRef<'div'>) {
  return (
    <div
      {...props}
      role="group"
      className={className ? `${styles.group} ${className}` : styles.group}
    />
  )
}

export function Field({
  id, label, error, children,
}: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <p id={`${id}-erreur`} className={styles.error}>{error}</p>}
    </div>
  )
}

export function TextInput(props: Omit<ComponentPropsWithRef<'input'>, 'className'>) {
  return <input {...props} className={styles.input} />
}

export function TextArea(props: Omit<ComponentPropsWithRef<'textarea'>, 'className'>) {
  return <textarea {...props} className={styles.input} />
}

type TextLinkProps = Omit<ComponentPropsWithRef<'a'>, 'className'> & { muted?: boolean }

export function TextLink({ muted, ...props }: TextLinkProps) {
  return <a {...props} className={styles.link} data-muted={muted ? '' : undefined} />
}

export function Banner({ variant, children }: { variant: 'success' | 'error'; children: ReactNode }) {
  return <div className={styles.banner} data-variant={variant}>{children}</div>
}
