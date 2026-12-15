import * as D from 'devalue';
import { browser } from '$app/env';
import { createSubscriber } from 'svelte/reactivity';
import { on } from 'svelte/events';
import type { StandardSchemaV1 } from '@standard-schema/spec';
import { onMount } from 'svelte';

export type StorageType = 'localStorage' | 'sessionStorage';

const encode = async (data: unknown): Promise<string> => {
  const strm = new Blob([D.stringify(data)]).stream().pipeThrough(new CompressionStream('gzip'));
  const bin = await new Response(strm).bytes();
  return bin.toBase64({ alphabet: 'base64url', omitPadding: true });
};

const decode = async (encoded: string): Promise<unknown> => {
  const bin = Uint8Array.fromBase64(encoded, { alphabet: 'base64url' });
  const strm = new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'));
  const s = await new Response(strm).text();
  return D.parse(s);
};

export const runeStorage = <T, TSchema extends StandardSchemaV1<unknown, T>>(
  key: string,
  schema: TSchema,
  initValue: T,
  type: StorageType = 'localStorage',
) => {
  let val = $state<T>(initValue);
  let inited = $state(false);
  let id: ReturnType<typeof setTimeout> | undefined;

  onMount(async () => {
    try {
      let v: string | null;
      if (type === 'localStorage') {
        v = localStorage.getItem(key);
      } else {
        v = sessionStorage.getItem(key);
      }
      if (v != null) {
        const decoded = await decode(v);
        const res = await schema['~standard'].validate(decoded);
        if (!res.issues) val = res.value;
        else console.error(res.issues);
      }
    } catch (e) {
      console.error(e);
    } finally {
      inited = true;
    }
  });

  $effect(() => {
    if (!inited) return;
    const vall = val;

    id = setTimeout(async () => {
      try {
        const encoded = await encode(vall);

        if (type === 'localStorage') {
          localStorage.setItem(key, encoded);
        } else {
          sessionStorage.setItem(key, encoded);
        }
      } catch (e) {
        console.error(e);
      }
    }, 800);

    return () => clearTimeout(id);
  });

  return {
    get current(): T {
      return val;
    },
    set current(newVal) {
      val = newVal;
    },
    update(updateFn: (prev: T) => T) {
      val = updateFn(val);
    },
  };
};

export class RStorage<T, TSchema extends StandardSchemaV1<unknown, T>> {
  readonly #fallback: T;
  readonly schema: TSchema;
  readonly key: string;
  readonly #subscribe: () => void;
  readonly type: StorageType;

  constructor(key: string, schema: TSchema, fallback: T, type: StorageType = 'localStorage') {
    this.key = key;
    this.schema = schema;
    this.#fallback = fallback;
    this.type = type;

    this.#subscribe = createSubscriber((update) => {
      const off = on(window, this.#eventName, update);
      return off;
    });
  }

  get #eventName(): string {
    return `x-change-${this.type}-${this.key}`;
  }

  getItem(): Promise<T> {
    this.#subscribe();

    const { promise, resolve } = Promise.withResolvers<T>();

    setTimeout(async () => {
      try {
        if (!browser) {
          resolve(this.#fallback);
          return;
        }

        let va: string | null;

        if (this.type === 'localStorage') {
          va = localStorage.getItem(this.key);
        } else {
          va = sessionStorage.getItem(this.key);
        }

        if (va == null) {
          resolve(this.#fallback);
          return;
        }

        const c = await decode(va);
        const parsed = await this.schema['~standard'].validate(c);

        if (parsed.issues) {
          console.error(parsed.issues);
          resolve(this.#fallback);
          return;
        }

        resolve(parsed.value);
      } catch (e) {
        console.error(e);
        resolve(this.#fallback);
      }
    }, 0);

    return promise;
  }

  setItem(val: T) {
    const { promise, resolve } = Promise.withResolvers<void>();

    setTimeout(async () => {
      try {
        if (!browser) {
          resolve();
          return;
        }

        const com = await encode(val);

        if (this.type === 'localStorage') {
          localStorage.setItem(this.key, com);
        } else {
          sessionStorage.setItem(this.key, com);
        }

        window.dispatchEvent(new Event(this.#eventName));
        resolve();
      } catch (e) {
        console.error(e);
        resolve();
      }
    }, 0);

    return promise;
  }

  async updateItem(updateFn: (prev: T) => T) {
    const prev = await this.getItem();
    await this.setItem(updateFn(prev));
  }
}
