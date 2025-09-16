/**
 * Utility Types
 * 
 * Comprehensive TypeScript utility types for enterprise applications.
 * Includes advanced type manipulations, branded types, conditional types,
 * and helper types for better type safety and developer experience.
 */

// ===============================
// BRANDED TYPES FOR TYPE SAFETY
// ===============================

declare const __brand: unique symbol;

export type Brand<T, TBrand extends string> = T & {
  readonly [__brand]: TBrand;
};

// Common branded types
export type UserId = Brand<string, 'UserId'>;
export type WorkoutId = Brand<string, 'WorkoutId'>;
export type ExerciseId = Brand<string, 'ExerciseId'>;
export type SessionId = Brand<string, 'SessionId'>;
export type EmailAddress = Brand<string, 'EmailAddress'>;
export type PhoneNumber = Brand<string, 'PhoneNumber'>;
export type Timestamp = Brand<number, 'Timestamp'>;
export type Duration = Brand<number, 'Duration'>;
export type Weight = Brand<number, 'Weight'>;
export type Distance = Brand<number, 'Distance'>;
export type Percentage = Brand<number, 'Percentage'>;
export type Score = Brand<number, 'Score'>;

// Brand constructors for runtime safety
export const createUserId = (value: string): UserId => value as UserId;
export const createWorkoutId = (value: string): WorkoutId => value as WorkoutId;
export const createExerciseId = (value: string): ExerciseId => value as ExerciseId;
export const createEmailAddress = (value: string): EmailAddress => value as EmailAddress;
export const createPhoneNumber = (value: string): PhoneNumber => value as PhoneNumber;
export const createTimestamp = (value: number): Timestamp => value as Timestamp;

// ===============================
// ADVANCED UTILITY TYPES
// ===============================

// Make specific properties required
export type RequireFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

// Make specific properties optional
export type OptionalFields<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

// Deep partial - makes all nested properties optional
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// Deep required - makes all nested properties required
export type DeepRequired<T> = {
  [P in keyof T]-?: T[P] extends object | undefined ? DeepRequired<NonNullable<T[P]>> : T[P];
};

// Deep readonly - makes all nested properties readonly
export type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};

// Non-empty array
export type NonEmptyArray<T> = [T, ...T[]];

// Exact type - prevents excess properties
export type Exact<T, U extends T> = T & Record<Exclude<keyof U, keyof T>, never>;

// Prettify - flattens intersection types for better IDE display
export type Prettify<T> = {
  [K in keyof T]: T[K];
} & {};

// Union to intersection
export type UnionToIntersection<U> = (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void ? I : never;

// Get function parameter types
export type Parameters<T extends (...args: unknown[]) => unknown> = T extends (...args: infer P) => unknown ? P : never;

// Get function return type
export type ReturnType<T extends (...args: unknown[]) => unknown> = T extends (...args: unknown[]) => infer R ? R : unknown;

// ===============================
// CONDITIONAL UTILITY TYPES
// ===============================

// Check if type extends another
export type Extends<T, U> = T extends U ? true : false;

// Get keys where value extends a type
export type KeysWhereValueExtends<T, U> = {
  [K in keyof T]: T[K] extends U ? K : never;
}[keyof T];

// Filter object by value type
export type FilterByValueType<T, U> = Pick<T, KeysWhereValueExtends<T, U>>;

// Exclude keys where value extends a type
export type ExcludeKeysWhereValueExtends<T, U> = {
  [K in keyof T]: T[K] extends U ? never : K;
}[keyof T];

// Omit by value type
export type OmitByValueType<T, U> = Pick<T, ExcludeKeysWhereValueExtends<T, U>>;

// Get optional keys
export type OptionalKeys<T> = {
  [K in keyof T]-?: {} extends Pick<T, K> ? K : never;
}[keyof T];

// Get required keys
export type RequiredKeys<T> = {
  [K in keyof T]-?: {} extends Pick<T, K> ? never : K;
}[keyof T];

// Split object into optional and required parts
export type SplitOptionalRequired<T> = {
  optional: Pick<T, OptionalKeys<T>>;
  required: Pick<T, RequiredKeys<T>>;
};

// ===============================
// ARRAY UTILITY TYPES
// ===============================

// Get array element type
export type ArrayElement<T> = T extends (infer U)[] ? U : T extends readonly (infer U)[] ? U : never;

// Get tuple length
export type Length<T extends readonly unknown[]> = T['length'];

// Get head of array
export type Head<T extends readonly unknown[]> = T extends readonly [infer H, ...unknown[]] ? H : never;

// Get tail of array
export type Tail<T extends readonly unknown[]> = T extends readonly [unknown, ...infer Rest] ? Rest : never;

// Check if array is empty
export type IsEmpty<T extends readonly unknown[]> = T extends readonly [] ? true : false;

// Flatten array one level
export type Flatten<T extends readonly unknown[]> = T extends readonly [infer First, ...infer Rest]
  ? First extends readonly unknown[]
    ? [...First, ...Flatten<Rest>]
    : [First, ...Flatten<Rest>]
  : [];

// ===============================
// OBJECT UTILITY TYPES
// ===============================

// Get object values as union
export type ValueOf<T> = T[keyof T];

// Get nested property type
export type NestedKeyOf<T> = {
  [K in keyof T & (string | number)]: T[K] extends object
    ? `${K}` | `${K}.${NestedKeyOf<T[K]>}`
    : `${K}`;
}[keyof T & (string | number)];

// Get value by nested path
export type NestedValue<T, K extends string> = K extends `${infer Key}.${infer Rest}`
  ? Key extends keyof T
    ? NestedValue<T[Key], Rest>
    : never
  : K extends keyof T
    ? T[K]
    : never;

// Merge two objects (B overrides A)
export type Merge<A, B> = Prettify<Omit<A, keyof B> & B>;

// Deep merge two objects
export type DeepMerge<A, B> = Prettify<{
  [K in keyof A | keyof B]: K extends keyof B
    ? K extends keyof A
      ? A[K] extends object
        ? B[K] extends object
          ? DeepMerge<A[K], B[K]>
          : B[K]
        : B[K]
      : B[K]
    : K extends keyof A
      ? A[K]
      : never;
}>;

// Make object mutable (remove readonly)
export type Mutable<T> = {
  -readonly [P in keyof T]: T[P];
};

// Make specific keys mutable
export type MutableKeys<T, K extends keyof T> = Merge<T, Mutable<Pick<T, K>>>;

// ===============================
// FUNCTION UTILITY TYPES
// ===============================

// Extract async function return type
export type AsyncReturnType<T extends (...args: unknown[]) => Promise<unknown>> = T extends (
  ...args: unknown[]
) => Promise<infer R>
  ? R
  : never;

// Create async version of function
export type AsyncFunction<T extends (...args: unknown[]) => unknown> = (
  ...args: Parameters<T>
) => Promise<ReturnType<T>>;

// Curried function type
export type Curried<T extends unknown[], R> = T extends [infer First, ...infer Rest]
  ? (arg: First) => Rest extends [] ? R : Curried<Rest, R>
  : R;

// Event handler type
export type EventHandler<T = Event> = (event: T) => void;

// Callback with error-first pattern
export type NodeCallback<T = unknown> = (error: Error | null, result?: T) => void;

// ===============================
// VALIDATION UTILITY TYPES
// ===============================

// Validator function type
export type Validator<T> = (value: T) => ValidationResult;

// Async validator function type
export type AsyncValidator<T> = (value: T) => Promise<ValidationResult>;

// Validation result
export interface ValidationResult {
  isValid: boolean;
  errors?: ValidationError[];
  warnings?: ValidationWarning[];
}

// Validation error
export interface ValidationError {
  field?: string;
  code: string;
  message: string;
  context?: Record<string, unknown>;
}

// Validation warning
export interface ValidationWarning {
  field?: string;
  code: string;
  message: string;
  context?: Record<string, unknown>;
}

// Schema validation type
export type Schema<T> = {
  [K in keyof T]: Validator<T[K]> | AsyncValidator<T[K]>;
};

// ===============================
// STATE MANAGEMENT UTILITY TYPES
// ===============================

// Action type for reducers
export interface Action<T = string, P = unknown> {
  type: T;
  payload?: P;
  meta?: Record<string, unknown>;
  error?: boolean;
}

// Action creator type
export type ActionCreator<T = string, P = unknown> = P extends undefined
  ? () => Action<T>
  : (payload: P) => Action<T, P>;

// Reducer type
export type Reducer<S, A extends Action = Action> = (state: S, action: A) => S;

// Selector type
export type Selector<S, R = unknown> = (state: S) => R;

// Thunk action type
export type ThunkAction<R, S> = (dispatch: Dispatch, getState: () => S) => R;

// Dispatch type
export type Dispatch<A extends Action = Action> = (action: A) => A;

// ===============================
// ERROR HANDLING UTILITY TYPES
// ===============================

// Result type for error handling
export type Result<T, E = Error> = Success<T> | Failure<E>;

export interface Success<T> {
  success: true;
  data: T;
}

export interface Failure<E> {
  success: false;
  error: E;
}

// Option type (Maybe monad)
export type Option<T> = Some<T> | None;

export interface Some<T> {
  hasValue: true;
  value: T;
}

export interface None {
  hasValue: false;
}

// Either type for handling two possible outcomes
export type Either<L, R> = Left<L> | Right<R>;

export interface Left<L> {
  isLeft: true;
  left: L;
}

export interface Right<R> {
  isLeft: false;
  right: R;
}

// ===============================
// PERFORMANCE UTILITY TYPES
// ===============================

// Lazy evaluation type
export type Lazy<T> = () => T;

// Memoized function type
export type Memoized<T extends (...args: unknown[]) => unknown> = T & {
  cache: Map<string, ReturnType<T>>;
  clear: () => void;
};

// Debounced function type
export type Debounced<T extends (...args: unknown[]) => unknown> = T & {
  cancel: () => void;
  flush: () => ReturnType<T> | undefined;
};

// Throttled function type
export type Throttled<T extends (...args: unknown[]) => unknown> = T & {
  cancel: () => void;
  flush: () => ReturnType<T> | undefined;
};

// ===============================
// COMPONENT UTILITY TYPES (React Native)
// ===============================

// Component props with children
export interface PropsWithChildren<P = {}> {
  children?: React.ReactNode;
}

// Component props with required children
export interface PropsWithRequiredChildren<P = {}> extends PropsWithChildren<P> {
  children: React.ReactNode;
}

// Forward ref component type
export type ForwardRefComponent<T, P = {}> = React.ForwardRefExoticComponent<
  React.PropsWithoutRef<P> & React.RefAttributes<T>
>;

// Event props for components
export interface EventProps<T = unknown> {
  onPress?: EventHandler<T>;
  onLongPress?: EventHandler<T>;
  onFocus?: EventHandler<T>;
  onBlur?: EventHandler<T>;
}

// Style props for components
export interface StyleProps {
  style?: React.ComponentProps<any>['style'];
  className?: string;
  testID?: string;
}

// ===============================
// HELPER FUNCTIONS FOR TYPE CHECKING
// ===============================

// Type guards
export const isString = (value: unknown): value is string => typeof value === 'string';
export const isNumber = (value: unknown): value is number => typeof value === 'number' && !isNaN(value);
export const isBoolean = (value: unknown): value is boolean => typeof value === 'boolean';
export const isObject = (value: unknown): value is object => typeof value === 'object' && value !== null;
export const isArray = <T>(value: unknown): value is T[] => Array.isArray(value);
export const isFunction = (value: unknown): value is Function => typeof value === 'function';
export const isPromise = <T>(value: unknown): value is Promise<T> => 
  value instanceof Promise || (isObject(value) && 'then' in value && isFunction(value.then));

// Null/undefined checks
export const isNull = (value: unknown): value is null => value === null;
export const isUndefined = (value: unknown): value is undefined => value === undefined;
export const isNullish = (value: unknown): value is null | undefined => value == null;
export const isNotNull = <T>(value: T | null): value is T => value !== null;
export const isNotUndefined = <T>(value: T | undefined): value is T => value !== undefined;
export const isNotNullish = <T>(value: T | null | undefined): value is T => value != null;

// Assertion functions
export const assertIsString = (value: unknown): asserts value is string => {
  if (!isString(value)) throw new TypeError('Expected string');
};

export const assertIsNumber = (value: unknown): asserts value is number => {
  if (!isNumber(value)) throw new TypeError('Expected number');
};

export const assertIsObject = (value: unknown): asserts value is object => {
  if (!isObject(value)) throw new TypeError('Expected object');
};

export const assertIsArray = <T>(value: unknown): asserts value is T[] => {
  if (!isArray(value)) throw new TypeError('Expected array');
};

// ===============================
// CONFIGURATION UTILITY TYPES
// ===============================

// Environment type
export type Environment = 'development' | 'staging' | 'production' | 'test';

// Configuration with environment-specific overrides
export type EnvironmentConfig<T> = T & {
  overrides?: Partial<Record<Environment, DeepPartial<T>>>;
};

// Feature flag type
export interface FeatureFlag {
  enabled: boolean;
  rolloutPercentage?: number;
  userWhitelist?: string[];
  userBlacklist?: string[];
  metadata?: Record<string, unknown>;
}

// Logger configuration
export interface LoggerConfig {
  level: 'debug' | 'info' | 'warn' | 'error';
  transports: ('console' | 'file' | 'remote')[];
  format?: string;
  metadata?: boolean;
  timestamp?: boolean;
}

// ===============================
// EXPORT ALL UTILITY TYPES
// ===============================

// Note: TypeScript utility types are already globally available
// No need to re-export them as they're built into the language:
// Partial<T>, Required<T>, Readonly<T>, Record<K,V>, Pick<T,K>, 
// Omit<T,K>, Exclude<T,U>, Extract<T,U>, NonNullable<T>, etc.
