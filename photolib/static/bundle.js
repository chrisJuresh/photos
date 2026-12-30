var il = Array.isArray, mf = Array.prototype.indexOf, Yo = Array.prototype.includes, cl = Array.from, wf = Object.defineProperty, zr = Object.getOwnPropertyDescriptor, _f = Object.getOwnPropertyDescriptors, Su = Object.prototype, bf = Array.prototype, _i = Object.getPrototypeOf, Zi = Object.isExtensible;
function Ss(n) {
  return typeof n == "function";
}
const Qt = () => {
};
function yf(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function Mu() {
  var n, t, a = new Promise((r, s) => {
    n = r, t = s;
  });
  return { promise: a, resolve: n, reject: t };
}
function bi(n, t, a = !1) {
  return n === void 0 ? a ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : n;
}
function cs(n, t) {
  if (Array.isArray(n))
    return n;
  if (t === void 0 || !(Symbol.iterator in n))
    return Array.from(n);
  const a = [];
  for (const r of n)
    if (a.push(r), a.length === t) break;
  return a;
}
const Kn = 2, Ls = 4, ul = 8, Eu = 1 << 24, Oa = 16, La = 32, _r = 64, Wl = 128, Ca = 512, Dn = 1024, jn = 2048, Ua = 4096, ca = 8192, xa = 16384, gs = 32768, Yl = 1 << 25, br = 65536, Ko = 1 << 17, xf = 1 << 18, qs = 1 << 19, kf = 1 << 20, Qa = 1 << 25, hs = 65536, Go = 1 << 21, Rs = 1 << 22, Or = 1 << 23, Cr = Symbol("$state"), Tu = Symbol("legacy props"), Sf = Symbol(""), Au = Symbol("attributes"), Kl = Symbol("class"), Gl = Symbol("style"), Xl = Symbol("text"), Do = Symbol("form reset"), _o = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Mf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Ru(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Ef() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Tf(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Af(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Rf() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Pf(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function zf() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Of(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Cf() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Lf() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Nf() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function If() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Df = 1, jf = 2, Pu = 4, Ff = 8, Bf = 16, Hf = 1, qf = 4, Uf = 8, Wf = 16, Yf = 1, Kf = 2, Gf = 4, zu = 1, Xf = 2, In = Symbol("uninitialized"), Vf = "http://www.w3.org/1999/xhtml";
function Jf() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Zf() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Qf() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Ou(n) {
  return n === this.v;
}
function $f(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function Cu(n) {
  return !$f(n, this.v);
}
const eh = [];
function Qi(n, t = !1, a = !1) {
  return jo(n, /* @__PURE__ */ new Map(), "", eh, null, a);
}
function jo(n, t, a, r, s = null, o = !1) {
  if (typeof n == "object" && n !== null) {
    var l = t.get(n);
    if (l !== void 0) return l;
    if (n instanceof Map) return (
      /** @type {Snapshot<T>} */
      new Map(n)
    );
    if (n instanceof Set) return (
      /** @type {Snapshot<T>} */
      new Set(n)
    );
    if (il(n)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(n.length)
      );
      t.set(n, i), s !== null && t.set(s, i);
      for (var c = 0; c < n.length; c += 1) {
        var u = n[c];
        c in n && (i[c] = jo(u, t, a, r, null, o));
      }
      return i;
    }
    if (_i(n) === Su) {
      i = {}, t.set(n, i), s !== null && t.set(s, i);
      for (var d of Object.keys(n))
        i[d] = jo(
          // @ts-expect-error
          n[d],
          t,
          a,
          r,
          null,
          o
        );
      return i;
    }
    if (n instanceof Date)
      return (
        /** @type {Snapshot<T>} */
        structuredClone(n)
      );
    if (typeof /** @type {T & { toJSON?: any } } */
    n.toJSON == "function" && !o)
      return jo(
        /** @type {T & { toJSON(): any } } */
        n.toJSON(),
        t,
        a,
        r,
        // Associate the instance with the toJSON clone
        n
      );
  }
  if (n instanceof EventTarget)
    return (
      /** @type {Snapshot<T>} */
      n
    );
  try {
    return (
      /** @type {Snapshot<T>} */
      structuredClone(n)
    );
  } catch {
    return (
      /** @type {Snapshot<T>} */
      n
    );
  }
}
let Jn = null;
function Ns(n) {
  Jn = n;
}
function jt(n, t = !1, a) {
  Jn = {
    p: Jn,
    i: !1,
    c: null,
    e: null,
    s: n,
    x: null,
    r: (
      /** @type {Effect} */
      Gt
    ),
    l: null
  };
}
function Ft(n) {
  var t = (
    /** @type {ComponentContext} */
    Jn
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      ed(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, Jn = t.p, n ?? /** @type {T} */
  {};
}
function Lu() {
  return !0;
}
let ss = [];
function Nu() {
  var n = ss;
  ss = [], yf(n);
}
function Ba(n) {
  if (ss.length === 0 && !co) {
    var t = ss;
    queueMicrotask(() => {
      t === ss && Nu();
    });
  }
  ss.push(n);
}
function th() {
  for (; ss.length > 0; )
    Nu();
}
function Iu(n) {
  var t = Gt;
  if (t === null)
    return Zt.f |= Or, n;
  if ((t.f & gs) === 0 && (t.f & Ls) === 0)
    throw n;
  Pr(n, t);
}
function Pr(n, t) {
  if (!(t !== null && (t.f & xa) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Wl) !== 0) {
        if ((t.f & gs) === 0)
          throw n;
        try {
          t.b.error(n);
          return;
        } catch (a) {
          n = a;
        }
      }
      t = t.parent;
    }
    throw n;
  }
}
const nh = -7169;
function An(n, t) {
  n.f = n.f & nh | t;
}
function yi(n) {
  (n.f & Ca) !== 0 || n.deps === null ? An(n, Dn) : An(n, Ua);
}
function Du(n) {
  if (n !== null)
    for (const t of n)
      (t.f & Kn) === 0 || (t.f & hs) === 0 || (t.f ^= hs, Du(
        /** @type {Derived} */
        t.deps
      ));
}
function ju(n, t, a) {
  (n.f & jn) !== 0 ? t.add(n) : (n.f & Ua) !== 0 && a.add(n), Du(n.deps), An(n, Dn);
}
let Ao = !1;
function ah(n) {
  var t = Ao;
  try {
    return Ao = !1, [n(), Ao];
  } finally {
    Ao = t;
  }
}
function dl(n, t) {
  if (t) {
    const a = document.body;
    n.autofocus = !0, Ba(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let $i = !1;
function rh() {
  $i || ($i = !0, document.addEventListener(
    "reset",
    (n) => {
      Promise.resolve().then(() => {
        if (!n.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            n.target.elements
          )
            t[Do]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function sh(n, t, a, r = !0) {
  r && a();
  for (var s of t)
    n.addEventListener(s, a);
  xo(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function nr(n) {
  var t = Zt, a = Gt;
  Na(null), tr(null);
  try {
    return n();
  } finally {
    Na(t), tr(a);
  }
}
function Fu(n, t, a, r = a) {
  n.addEventListener(t, () => nr(a));
  const s = (
    /** @type {any} */
    n[Do]
  );
  s ? n[Do] = () => {
    s(), r(!0);
  } : n[Do] = () => r(!0), rh();
}
function Bu(n) {
  let t = 0, a = vs(0), r;
  return () => {
    Ei() && (e(a), ko(() => (t === 0 && (r = wn(() => n(() => uo(a)))), t += 1, () => {
      Ba(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, uo(a));
      });
    })));
  };
}
var oh = br | qs;
function lh(n, t, a, r) {
  new ih(n, t, a, r);
}
class ih {
  /** @type {Boundary | null} */
  parent;
  is_pending = !1;
  /**
   * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
   * Inherited from parent boundary, or defaults to identity.
   * @type {(error: unknown) => unknown}
   */
  transform_error;
  /** @type {TemplateNode} */
  #e;
  /** @type {TemplateNode | null} */
  #n = null;
  /** @type {BoundaryProps} */
  #t;
  /** @type {((anchor: Node) => void)} */
  #l;
  /** @type {Effect} */
  #r;
  /** @type {Effect | null} */
  #o = null;
  /** @type {Effect | null} */
  #a = null;
  /** @type {Effect | null} */
  #i = null;
  /** @type {DocumentFragment | null} */
  #s = null;
  #p = 0;
  #c = 0;
  #u = !1;
  /** @type {Set<Effect>} */
  #f = /* @__PURE__ */ new Set();
  /** @type {Set<Effect>} */
  #g = /* @__PURE__ */ new Set();
  /**
   * A source containing the number of pending async deriveds/expressions.
   * Only created if `$effect.pending()` is used inside the boundary,
   * otherwise updating the source results in needless `Batch.ensure()`
   * calls followed by no-op flushes
   * @type {Source<number> | null}
   */
  #d = null;
  #w = Bu(() => (this.#d = vs(this.#p), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, a, r, s) {
    this.#e = t, this.#t = a, this.#l = (o) => {
      var l = (
        /** @type {Effect} */
        Gt
      );
      l.b = this, l.f |= Wl, r(o);
    }, this.parent = /** @type {Effect} */
    Gt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Ws(() => {
      this.#h();
    }, oh);
  }
  #m() {
    try {
      this.#o = Pa(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#_(t);
    Ba(s), a && (this.#i = Pa(() => {
      a(
        this.#e,
        () => t,
        () => r
      );
    }));
  }
  /**
   * Creates the `reset` function for a failed boundary, along with a function
   * that invokes `onerror` with it (if provided)
   * @param {unknown} error
   * @returns {{ reset: () => void, invoke_onerror: () => void }}
   */
  #_(t) {
    var a = !1, r = !1;
    const s = () => {
      if (a) {
        Qf();
        return;
      }
      a = !0, r && If(), this.#i !== null && ds(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(t, s), r = !1;
      } catch (l) {
        Pr(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#a = Pa(() => t(this.#e)), Ba(() => {
      var a = this.#s = document.createDocumentFragment(), r = gr();
      a.append(r), this.#o = this.#v(() => Pa(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, ds(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#b(
        /** @type {Batch} */
        Kt
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = Pa(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Ai(this.#o, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = Pa(() => a(this.#e));
      } else
        this.#b(
          /** @type {Batch} */
          Kt
        );
    } catch (a) {
      this.error(a);
    }
  }
  /**
   * @param {Batch} batch
   */
  #b(t) {
    this.is_pending = !1, t.transfer_effects(this.#f, this.#g);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    ju(t, this.#f, this.#g);
  }
  /**
   * Returns `false` if the effect exists inside a boundary whose pending snippet is shown
   * @returns {boolean}
   */
  is_rendered() {
    return !this.is_pending && (!this.parent || this.parent.is_rendered());
  }
  has_pending_snippet() {
    return !!this.#t.pending;
  }
  /**
   * @template T
   * @param {() => T} fn
   */
  #v(t) {
    var a = Gt, r = Zt, s = Jn;
    tr(this.#r), Na(this.#r), Ns(this.#r.ctx);
    try {
      return Lr.ensure(), t();
    } catch (o) {
      return Iu(o), null;
    } finally {
      tr(a), Na(r), Ns(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #k(t, a) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(t, a);
      return;
    }
    this.#c += t, this.#c === 0 && (this.#b(a), this.#a && ds(this.#a, () => {
      this.#a = null;
    }), this.#s && (this.#e.before(this.#s), this.#s = null));
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary,
   * and controls when the current `pending` snippet (if any) is removed.
   * Do not call from inside the class
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  update_pending_count(t, a) {
    this.#k(t, a), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, Ba(() => {
      this.#u = !1, this.#d && Is(this.#d, this.#p);
    }));
  }
  get_effect_pending() {
    return this.#w(), e(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(t) {
    if (!this.#t.onerror && !this.#t.failed)
      throw t;
    Kt?.is_fork ? (this.#o && Kt.skip_effect(this.#o), this.#a && Kt.skip_effect(this.#a), this.#i && Kt.skip_effect(this.#i), Kt.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (ma(this.#o), this.#o = null), this.#a && (ma(this.#a), this.#a = null), this.#i && (ma(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), a && (this.#i = this.#v(() => {
        try {
          return Pa(() => {
            var i = (
              /** @type {Effect} */
              Gt
            );
            i.b = this, i.f |= Wl, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Pr(
            i,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    Ba(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Pr(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => Pr(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function ch(n, t, a, r) {
  const s = vo;
  var o = n.filter((w) => !w.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Gt
  ), c = uh(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((w) => w.promise)) : null;
  function d(w) {
    if ((i.f & xa) === 0) {
      c();
      try {
        r([...l, ...w]);
      } catch (k) {
        Pr(k, i);
      }
      Xo();
    }
  }
  var p = Hu();
  if (a.length === 0) {
    u.then(() => d([])).finally(p);
    return;
  }
  function v() {
    Promise.all(a.map((w) => /* @__PURE__ */ dh(w))).then(d).catch((w) => Pr(w, i)).finally(p);
  }
  u ? u.then(() => {
    c(), v(), Xo();
  }) : v();
}
function uh() {
  var n = (
    /** @type {Effect} */
    Gt
  ), t = Zt, a = Jn, r = (
    /** @type {Batch} */
    Kt
  );
  return function(o = !0) {
    tr(n), Na(t), Ns(a), o && (n.f & xa) === 0 && (r?.activate(), r?.apply());
  };
}
function Xo(n = !0) {
  tr(null), Na(null), Ns(null), n && Kt?.deactivate();
}
function Hu() {
  var n = (
    /** @type {Effect} */
    Gt
  ), t = n.b, a = (
    /** @type {Batch} */
    Kt
  ), r = !!t?.is_rendered();
  return t?.update_pending_count(1, a), a.increment(r, n), () => {
    t?.update_pending_count(-1, a), a.decrement(r, n);
  };
}
// @__NO_SIDE_EFFECTS__
function vo(n) {
  var t = Kn | jn;
  return Gt !== null && (Gt.f |= qs), {
    ctx: Jn,
    deps: null,
    effects: null,
    equals: Ou,
    f: t,
    fn: n,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      In
    ),
    wv: 0,
    parent: Gt,
    ac: null
  };
}
const no = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function dh(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Gt
  );
  r === null && Ef();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = vs(
    /** @type {V} */
    In
  ), l = !Zt, i = /* @__PURE__ */ new Set();
  return Eh(() => {
    var c = (
      /** @type {Effect} */
      Gt
    ), u = Mu();
    s = u.promise;
    try {
      Promise.resolve(n()).then(u.resolve, (w) => {
        w !== _o && u.reject(w);
      }).finally(Xo);
    } catch (w) {
      u.reject(w), Xo();
    }
    var d = (
      /** @type {Batch} */
      Kt
    );
    if (l) {
      if ((c.f & gs) !== 0)
        var p = Hu();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(no);
      else
        for (const w of i.values())
          w.reject(no);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const v = (w, k = void 0) => {
      p?.(), i.delete(u), k !== no && (d.activate(), k ? (o.f |= Or, Is(o, k)) : ((o.f & Or) !== 0 && (o.f ^= Or), Is(o, w)), d.deactivate());
    };
    u.promise.then(v, (w) => v(null, w || "unknown"));
  }), xo(() => {
    for (const c of i)
      c.reject(no);
  }), new Promise((c) => {
    function u(d) {
      function p() {
        d === s ? c(o) : u(s);
      }
      d.then(p, p);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function q(n) {
  const t = /* @__PURE__ */ vo(n);
  return sd(t), t;
}
// @__NO_SIDE_EFFECTS__
function bo(n) {
  const t = /* @__PURE__ */ vo(n);
  return t.equals = Cu, t;
}
function fh(n) {
  var t = n.effects;
  if (t !== null) {
    n.effects = null;
    for (var a = 0; a < t.length; a += 1)
      ma(
        /** @type {Effect} */
        t[a]
      );
  }
}
function xi(n) {
  var t, a = Gt, r = n.parent;
  if (!yr && r !== null && n.v !== In && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (xa | ca)) !== 0)
    return Jf(), n.v;
  tr(r);
  try {
    n.f &= ~hs, fh(n), t = cd(n);
  } finally {
    tr(a);
  }
  return t;
}
function qu(n) {
  var t = xi(n);
  if (!n.equals(t) && (n.wv = ld(), (!Kt?.is_fork || n.deps === null) && (Kt !== null ? (Kt.capture(n, t, !0), Vl?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    An(n, Dn);
    return;
  }
  yr || (Ha !== null ? (Ei() || Kt?.is_fork) && Ha.set(n, t) : yi(n));
}
function hh(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && nr(() => {
        t.ac.abort(_o), t.ac = null;
      }), t.fn !== null && (t.teardown = Qt), po(t, 0), Ti(t));
}
function Uu(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && Ds(t);
}
let bl = null, ws = null, Kt = null, Vl = null, Ha = null, Jl = null, co = !1, yl = !1, Ms = null, Fo = null;
var ec = 0;
let vh = 1;
class Lr {
  id = vh++;
  /** True as soon as `#process` was called */
  #e = !1;
  linked = !0;
  /** @type {Batch | null} */
  #n = null;
  /** @type {Batch | null} */
  #t = null;
  /** @type {Map<Effect, ReturnType<typeof deferred<any>>>} */
  async_deriveds = /* @__PURE__ */ new Map();
  /**
   * The current values of any signals that are updated in this batch.
   * Tuple format: [value, is_derived] (note: is_derived is false for deriveds, too, if they were overridden via assignment)
   * They keys of this map are identical to `this.#previous`
   * @type {Map<Value, [any, boolean]>}
   */
  current = /* @__PURE__ */ new Map();
  /**
   * The values of any signals (sources and deriveds) that are updated in this batch _before_ those updates took place.
   * They keys of this map are identical to `this.#current`
   * @type {Map<Value, any>}
   */
  previous = /* @__PURE__ */ new Map();
  /**
   * When the batch is committed (and the DOM is updated), we need to remove old branches
   * and append new ones by calling the functions added inside (if/each/key/etc) blocks
   * @type {Set<(batch: Batch) => void>}
   */
  #l = /* @__PURE__ */ new Set();
  /**
   * If a fork is discarded, we need to destroy any effects that are no longer needed
   * @type {Set<(batch: Batch) => void>}
   */
  #r = /* @__PURE__ */ new Set();
  /**
   * The number of async effects that are currently in flight
   */
  #o = 0;
  /**
   * Async effects that are currently in flight, _not_ inside a pending boundary
   * @type {Map<Effect, number>}
   */
  #a = /* @__PURE__ */ new Map();
  /**
   * A deferred that resolves when the batch is committed, used with `settled()`
   * TODO replace with Promise.withResolvers once supported widely enough
   * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
   */
  #i = null;
  /**
   * The root effects that need to be flushed
   * @type {Effect[]}
   */
  #s = [];
  /**
   * Effects created while this batch was active.
   * @type {Effect[]}
   */
  #p = [];
  /**
   * Deferred effects (which run after async work has completed) that are DIRTY
   * @type {Set<Effect>}
   */
  #c = /* @__PURE__ */ new Set();
  /**
   * Deferred effects that are MAYBE_DIRTY
   * @type {Set<Effect>}
   */
  #u = /* @__PURE__ */ new Set();
  /**
   * A map of branches that still exist, but will be destroyed when this batch
   * is committed — we skip over these during `process`.
   * The value contains child effects that were dirty/maybe_dirty before being reset,
   * so they can be rescheduled if the branch survives.
   * @type {Map<Effect, { d: Effect[], m: Effect[] }>}
   */
  #f = /* @__PURE__ */ new Map();
  /**
   * Inverse of #skipped_branches which we need to tell prior batches to unskip them when committing
   * @type {Set<Effect>}
   */
  #g = /* @__PURE__ */ new Set();
  is_fork = !1;
  #d = !1;
  constructor() {
    ws === null ? bl = ws = this : (ws.#t = this, this.#n = ws), ws = this;
  }
  #w() {
    if (this.is_fork) return !0;
    for (const r of this.#a.keys()) {
      for (var t = r, a = !1; t.parent !== null; ) {
        if (this.#f.has(t)) {
          a = !0;
          break;
        }
        t = t.parent;
      }
      if (!a)
        return !0;
    }
    return !1;
  }
  /**
   * Add an effect to the #skipped_branches map and reset its children
   * @param {Effect} effect
   */
  skip_effect(t) {
    this.#f.has(t) || this.#f.set(t, { d: [], m: [] }), this.#g.delete(t);
  }
  /**
   * Remove an effect from the #skipped_branches map and reschedule
   * any tracked dirty/maybe_dirty child effects
   * @param {Effect} effect
   * @param {(e: Effect) => void} callback
   */
  unskip_effect(t, a = (r) => this.schedule(r)) {
    var r = this.#f.get(t);
    if (r) {
      this.#f.delete(t);
      for (var s of r.d)
        An(s, jn), a(s);
      for (s of r.m)
        An(s, Ua), a(s);
    }
    this.#g.add(t);
  }
  #m() {
    this.#e = !0, ec++ > 1e3 && (this.#v(), gh());
    for (const c of this.#c)
      this.#u.delete(c), An(c, jn), this.schedule(c);
    for (const c of this.#u)
      An(c, Ua), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = Ms = [], r = [], s = Fo = [];
    for (const c of t)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw Ku(c), this.#w() || this.discard(), u;
      }
    if (Kt = null, s.length > 0) {
      var o = Lr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Ms = null, Fo = null, this.#w()) {
      this.#h(r), this.#h(a);
      for (const [c, u] of this.#f)
        Yu(c, u);
      s.length > 0 && /** @type {unknown} */
      Kt.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#h(r), this.#h(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Vl = this, tc(r), tc(a), Vl = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Kt
    );
    if (this.#o === 0 && (this.#s.length === 0 || i !== null) && this.#v(), this.#s.length > 0)
      if (i !== null) {
        const c = i;
        c.#s.push(...this.#s.filter((u) => !c.#s.includes(u)));
      } else
        i = this;
    i !== null && i.#m();
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   */
  #y(t, a, r) {
    t.f ^= Dn;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (La | _r)) !== 0, i = l && (o & Dn) !== 0, c = i || (o & ca) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Dn : (o & Ls) !== 0 ? a.push(s) : So(s) && ((o & Oa) !== 0 && this.#u.add(s), Ds(s));
        var u = s.first;
        if (u !== null) {
          s = u;
          continue;
        }
      }
      for (; s !== null; ) {
        var d = s.next;
        if (d !== null) {
          s = d;
          break;
        }
        s = s.parent;
      }
    }
  }
  #_() {
    for (var t = this.#n; t !== null; ) {
      if (!t.is_fork) {
        for (const [a, [, r]] of this.current)
          if (t.current.has(a) && !r)
            return t;
      }
      t = t.#n;
    }
    return null;
  }
  /**
   * @param {Batch} batch
   */
  #x(t) {
    for (const [r, s] of t.current)
      !this.previous.has(r) && t.previous.has(r) && this.previous.set(r, t.previous.get(r)), this.current.set(r, s);
    for (const [r, s] of t.async_deriveds) {
      const o = this.async_deriveds.get(r);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    t.async_deriveds.clear(), this.transfer_effects(t.#c, t.#u);
    const a = (r) => {
      var s = r.reactions;
      if (s !== null && !((r.f & Kn) !== 0 && (r.f & (jn | Ua)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & Kn) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Rs | Oa) && !this.async_deriveds.has(l) && (this.#u.delete(l), An(l, jn), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => t.discard()), t.#v(), Kt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(t) {
    for (var a = 0; a < t.length; a += 1)
      ju(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== In && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Or) === 0 && (this.current.set(t, [a, r]), Ha?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Kt = this;
  }
  deactivate() {
    Kt = null, Ha = null;
  }
  flush() {
    try {
      yl = !0, Kt = this, this.#m();
    } finally {
      ec = 0, Jl = null, Ms = null, Fo = null, yl = !1, Kt = null, Ha = null, us.clear();
    }
  }
  discard() {
    for (const t of this.#r) t(this);
    this.#r.clear();
    for (const t of this.async_deriveds.values())
      t.reject(no);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #b() {
    for (let p = bl; p !== null; p = p.#t) {
      var t = p.id < this.id, a = [];
      for (const [v, [w, k]] of this.current) {
        if (p.current.has(v)) {
          var r = (
            /** @type {[any, boolean]} */
            p.current.get(v)[0]
          );
          if (t && w !== r)
            p.current.set(v, [w, k]);
          else
            continue;
        }
        a.push(v);
      }
      if (t)
        for (const [v, w] of this.async_deriveds) {
          const k = p.async_deriveds.get(v);
          k && w.promise.then(k.resolve).catch(k.reject);
        }
      var s = [...p.current.keys()].filter(
        (v) => !/** @type {[any, boolean]} */
        p.current.get(v)[1]
      );
      if (!(!p.#e || s.length === 0)) {
        var o = s.filter((v) => !this.current.has(v));
        if (o.length === 0)
          t && p.discard();
        else if (a.length > 0) {
          if (t)
            for (const v of this.#g)
              p.unskip_effect(v, (w) => {
                (w.f & (Oa | Rs)) !== 0 ? p.schedule(w) : p.#h([w]);
              });
          p.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            Wu(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...p.current].filter(([v, w]) => {
            const k = this.current.get(v);
            return k ? k[0] !== w[0] || k[1] !== w[1] : !0;
          }).map(([v]) => v);
          if (u.length > 0)
            for (const v of this.#p)
              (v.f & (xa | ca | Ko)) === 0 && ki(v, u, i) && ((v.f & (Rs | Oa)) !== 0 ? (An(v, jn), p.schedule(v)) : p.#c.add(v));
          if (p.#s.length > 0 && !p.#d) {
            p.apply();
            for (var d of p.#s)
              p.#y(d, [], []);
            p.#s = [];
          }
          p.deactivate();
        }
      }
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  increment(t, a) {
    if (this.#o += 1, t) {
      let r = this.#a.get(a) ?? 0;
      this.#a.set(a, r + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, a) {
    if (this.#o -= 1, t) {
      let r = this.#a.get(a) ?? 0;
      r === 1 ? this.#a.delete(a) : this.#a.set(a, r - 1);
    }
    this.#d || (this.#d = !0, Ba(() => {
      this.#d = !1, this.linked && this.flush();
    }));
  }
  /**
   * @param {Set<Effect>} dirty_effects
   * @param {Set<Effect>} maybe_dirty_effects
   */
  transfer_effects(t, a) {
    for (const r of t)
      this.#c.add(r);
    for (const r of a)
      this.#u.add(r);
    t.clear(), a.clear();
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(t) {
    this.#l.add(t);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    this.#r.add(t);
  }
  settled() {
    return (this.#i ??= Mu()).promise;
  }
  static ensure() {
    if (Kt === null) {
      const t = Kt = new Lr();
      !yl && !co && Ba(() => {
        t.#e || t.flush();
      });
    }
    return Kt;
  }
  apply() {
    {
      Ha = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Jl = t, t.b?.is_pending && (t.f & (Ls | ul | Eu)) !== 0 && (t.f & gs) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (Ms !== null && a === Gt && (Zt === null || (Zt.f & Kn) === 0))
        return;
      if ((r & (_r | La)) !== 0) {
        if ((r & Dn) === 0)
          return;
        a.f ^= Dn;
      }
    }
    this.#s.push(a);
  }
  #v() {
    if (this.linked) {
      var t = this.#n, a = this.#t;
      t === null ? bl = a : t.#t = a, a === null ? ws = t : a.#n = t, this.linked = !1;
    }
  }
}
function ph(n) {
  var t = co;
  co = !0;
  try {
    for (var a; ; ) {
      if (th(), Kt === null)
        return (
          /** @type {T} */
          a
        );
      Kt.flush();
    }
  } finally {
    co = t;
  }
}
function gh() {
  try {
    zf();
  } catch (n) {
    Pr(n, Jl);
  }
}
let dr = null;
function tc(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (xa | ca)) === 0 && So(r) && (dr = /* @__PURE__ */ new Set(), Ds(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && nd(r), dr?.size > 0)) {
        us.clear();
        for (const s of dr) {
          if ((s.f & (xa | ca)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            dr.has(l) && (dr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (xa | ca)) === 0 && Ds(c);
          }
        }
        dr.clear();
      }
    }
    dr = null;
  }
}
function Wu(n, t, a, r) {
  if (!a.has(n) && (a.add(n), n.reactions !== null))
    for (const s of n.reactions) {
      const o = s.f;
      (o & Kn) !== 0 ? Wu(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (Rs | Oa)) !== 0 && (o & jn) === 0 && ki(s, t, r) && (An(s, jn), Si(
        /** @type {Effect} */
        s
      ));
    }
}
function ki(n, t, a) {
  const r = a.get(n);
  if (r !== void 0) return r;
  if (n.deps !== null)
    for (const s of n.deps) {
      if (Yo.call(t, s))
        return !0;
      if ((s.f & Kn) !== 0 && ki(
        /** @type {Derived} */
        s,
        t,
        a
      ))
        return a.set(
          /** @type {Derived} */
          s,
          !0
        ), !0;
    }
  return a.set(n, !1), !1;
}
function Si(n) {
  Kt.schedule(n);
}
function Yu(n, t) {
  if (!((n.f & La) !== 0 && (n.f & Dn) !== 0)) {
    (n.f & jn) !== 0 ? t.d.push(n) : (n.f & Ua) !== 0 && t.m.push(n), An(n, Dn);
    for (var a = n.first; a !== null; )
      Yu(a, t), a = a.next;
  }
}
function Ku(n) {
  An(n, Dn);
  for (var t = n.first; t !== null; )
    Ku(t), t = t.next;
}
let Vo = /* @__PURE__ */ new Set();
const us = /* @__PURE__ */ new Map();
let Gu = !1;
function vs(n, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: n,
    reactions: null,
    equals: Ou,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function V(n, t) {
  const a = vs(n);
  return sd(a), a;
}
// @__NO_SIDE_EFFECTS__
function mh(n, t = !1, a = !0) {
  const r = vs(n);
  return t || (r.equals = Cu), r;
}
function g(n, t, a = !1) {
  Zt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!qa || (Zt.f & Ko) !== 0) && Lu() && (Zt.f & (Kn | Oa | Rs | Ko)) !== 0 && (er === null || !er.has(n)) && Nf();
  let r = a ? qt(t) : t;
  return Is(n, r, Fo);
}
function Is(n, t, a = null) {
  if (!n.equals(t)) {
    us.set(n, yr ? t : n.v);
    var r = Lr.ensure();
    if (r.capture(n, t), (n.f & Kn) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & jn) !== 0 && xi(s), Ha === null && yi(s);
    }
    n.wv = ld(), Xu(n, jn, a), Gt !== null && (Gt.f & Dn) !== 0 && (Gt.f & (La | _r)) === 0 && (Aa === null ? Rh([n]) : Aa.push(n)), !r.is_fork && Vo.size > 0 && !Gu && wh();
  }
  return t;
}
function wh() {
  Gu = !1;
  for (const n of Vo) {
    (n.f & Dn) !== 0 && An(n, Ua);
    let t;
    try {
      t = So(n);
    } catch {
      t = !0;
    }
    t && Ds(n);
  }
  Vo.clear();
}
function Mi(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return g(n, a), r;
}
function uo(n) {
  g(n, n.v + 1);
}
function Xu(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & jn) === 0;
      if (c && An(l, t), (i & Ko) !== 0)
        Vo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Kn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Ha?.delete(u), (i & hs) === 0 && (i & Ca && (Gt === null || (Gt.f & Go) === 0) && (l.f |= hs), Xu(u, Ua, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Oa) !== 0 && dr !== null && dr.add(d), a !== null ? a.push(d) : Si(d);
      }
    }
}
function qt(n) {
  if (typeof n != "object" || n === null || Cr in n)
    return n;
  const t = _i(n);
  if (t !== Su && t !== bf)
    return n;
  var a = /* @__PURE__ */ new Map(), r = il(n), s = /* @__PURE__ */ V(0), o = fs, l = (i) => {
    if (fs === o)
      return i();
    var c = Zt, u = fs;
    Na(null), rc(o);
    var d = i();
    return Na(c), rc(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ V(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Cf();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var p = /* @__PURE__ */ V(u.value);
          return a.set(c, p), p;
        }) : g(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ V(In));
            a.set(c, d), uo(s);
          }
        } else
          g(u, In), uo(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Cr)
          return n;
        var d = a.get(c), p = c in i;
        if (d === void 0 && (!p || zr(i, c)?.writable) && (d = l(() => {
          var w = qt(p ? i[c] : In), k = /* @__PURE__ */ V(w);
          return k;
        }), a.set(c, d)), d !== void 0) {
          var v = e(d);
          return v === In ? void 0 : v;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = a.get(c);
          d && (u.value = e(d));
        } else if (u === void 0) {
          var p = a.get(c), v = p?.v;
          if (p !== void 0 && v !== In)
            return {
              enumerable: !0,
              configurable: !0,
              value: v,
              writable: !0
            };
        }
        return u;
      },
      has(i, c) {
        if (c === Cr)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== In || Reflect.has(i, c);
        if (u !== void 0 || Gt !== null && (!d || zr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var v = d ? qt(i[c]) : In, w = /* @__PURE__ */ V(v);
            return w;
          }), a.set(c, u));
          var p = e(u);
          if (p === In)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var p = a.get(c), v = c in i;
        if (r && c === "length")
          for (var w = u; w < /** @type {Source<number>} */
          p.v; w += 1) {
            var k = a.get(w + "");
            k !== void 0 ? g(k, In) : w in i && (k = l(() => /* @__PURE__ */ V(In)), a.set(w + "", k));
          }
        if (p === void 0)
          (!v || zr(i, c)?.writable) && (p = l(() => /* @__PURE__ */ V(void 0)), g(p, qt(u)), a.set(c, p));
        else {
          v = p.v !== In;
          var _ = l(() => qt(u));
          g(p, _);
        }
        var m = Reflect.getOwnPropertyDescriptor(i, c);
        if (m?.set && m.set.call(d, u), !v) {
          if (r && typeof c == "string") {
            var x = (
              /** @type {Source<number>} */
              a.get("length")
            ), S = Number(c);
            Number.isInteger(S) && S >= x.v && g(x, S + 1);
          }
          uo(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((p) => {
          var v = a.get(p);
          return v === void 0 || v.v !== In;
        });
        for (var [u, d] of a)
          d.v !== In && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        Lf();
      }
    }
  );
}
function nc(n) {
  try {
    if (n !== null && typeof n == "object" && Cr in n)
      return n[Cr];
  } catch {
  }
  return n;
}
function _h(n, t) {
  return Object.is(nc(n), nc(t));
}
var _n, Vu, Ju, Zu, Qu;
function bh() {
  if (_n === void 0) {
    _n = window, Vu = document, Ju = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    Zu = zr(t, "firstChild").get, Qu = zr(t, "nextSibling").get, Zi(n) && (n[Kl] = void 0, n[Au] = null, n[Gl] = void 0, n.__e = void 0), Zi(a) && (a[Xl] = void 0);
  }
}
function gr(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function fr(n) {
  return (
    /** @type {TemplateNode | null} */
    Zu.call(n)
  );
}
// @__NO_SIDE_EFFECTS__
function yo(n) {
  return (
    /** @type {TemplateNode | null} */
    Qu.call(n)
  );
}
function f(n, t) {
  return /* @__PURE__ */ fr(n);
}
function Xe(n, t = !1) {
  {
    var a = /* @__PURE__ */ fr(n);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ yo(a) : a;
  }
}
function h(n, t = 1, a = !1) {
  let r = n;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ yo(r);
  return r;
}
function yh(n) {
  n.textContent = "";
}
function $u() {
  return !1;
}
function xh(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function kh(n) {
  Gt === null && (Zt === null && Pf(), Rf()), yr && Af();
}
function Sh(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function xr(n, t) {
  var a = Gt;
  a !== null && (a.f & ca) !== 0 && (n |= ca);
  var r = {
    ctx: Jn,
    deps: null,
    nodes: null,
    f: n | jn | Ca,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: a,
    b: a && a.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  Kt?.register_created_effect(r);
  var s = r;
  if ((n & Ls) !== 0)
    Ms !== null ? Ms.push(r) : Lr.ensure().schedule(r);
  else if (t !== null) {
    try {
      Ds(r);
    } catch (l) {
      throw ma(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & qs) === 0 && (s = s.first, (n & Oa) !== 0 && (n & br) !== 0 && s !== null && (s.f |= br));
  }
  if (s !== null && (s.parent = a, a !== null && Sh(s, a), Zt !== null && (Zt.f & Kn) !== 0 && (n & _r) === 0)) {
    var o = (
      /** @type {Derived} */
      Zt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function Ei() {
  return Zt !== null && !qa;
}
function xo(n) {
  const t = xr(ul, null);
  return An(t, Dn), t.teardown = n, t;
}
function zt(n) {
  kh();
  var t = (
    /** @type {Effect} */
    Gt.f
  ), a = !Zt && (t & La) !== 0 && Jn !== null && !Jn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Jn
    );
    (r.e ??= []).push(n);
  } else
    return ed(n);
}
function ed(n) {
  return xr(Ls | kf, n);
}
function Mh(n) {
  Lr.ensure();
  const t = xr(_r | qs, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? ds(t, () => {
      ma(t), r(void 0);
    }) : (ma(t), r(void 0));
  });
}
function Us(n) {
  return xr(Ls, n);
}
function Eh(n) {
  return xr(Rs | qs, n);
}
function ko(n, t = 0) {
  return xr(ul | t, n);
}
function N(n, t = [], a = [], r = []) {
  ch(r, t, a, (s) => {
    xr(ul, () => {
      n(...s.map(e));
    });
  });
}
function Ws(n, t = 0) {
  var a = xr(Oa | t, n);
  return a;
}
function Pa(n) {
  return xr(La | qs, n);
}
function td(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = yr, r = Zt;
    ac(!0), Na(null);
    try {
      t.call(null);
    } finally {
      ac(a), Na(r);
    }
  }
}
function Ti(n, t = !1) {
  var a = n.first;
  for (n.first = n.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && nr(() => {
      s.abort(_o);
    });
    var r = a.next;
    (a.f & _r) !== 0 ? a.parent = null : ma(a, t), a = r;
  }
}
function Th(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & La) === 0 && ma(t), t = a;
  }
}
function ma(n, t = !0) {
  var a = !1;
  (t || (n.f & xf) !== 0) && n.nodes !== null && n.nodes.end !== null && (Ah(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= Yl, Ti(n, t && !a), po(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  td(n), n.f ^= Yl, n.f |= xa;
  var s = n.parent;
  s !== null && s.first !== null && nd(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function Ah(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ yo(n);
    n.remove(), n = a;
  }
}
function nd(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function ds(n, t, a = !0) {
  var r = [];
  ad(n, r, !0);
  var s = () => {
    a && ma(n), t && t();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function ad(n, t, a) {
  if ((n.f & ca) === 0) {
    n.f ^= ca;
    var r = n.nodes && n.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && t.push(i);
    for (var s = n.first; s !== null; ) {
      var o = s.next;
      if ((s.f & _r) === 0) {
        var l = (s.f & br) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & La) !== 0 && (n.f & Oa) !== 0;
        ad(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function Jo(n) {
  rd(n, !0);
}
function rd(n, t) {
  if ((n.f & ca) !== 0) {
    n.f ^= ca, (n.f & Dn) === 0 && (An(n, jn), Lr.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & br) !== 0 || (a.f & La) !== 0;
      rd(a, s ? t : !1), a = r;
    }
    var o = n.nodes && n.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function Ai(n, t) {
  if (n.nodes)
    for (var a = n.nodes.start, r = n.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ yo(a);
      t.append(a), a = s;
    }
}
let Bo = !1, yr = !1;
function ac(n) {
  yr = n;
}
let Zt = null, qa = !1;
function Na(n) {
  Zt = n;
}
let Gt = null;
function tr(n) {
  Gt = n;
}
let er = null;
function sd(n) {
  Zt !== null && (er ??= /* @__PURE__ */ new Set()).add(n);
}
let ga = null, ya = 0, Aa = null;
function Rh(n) {
  Aa = n;
}
let od = 1, os = 0, fs = os;
function rc(n) {
  fs = n;
}
function ld() {
  return ++od;
}
function So(n) {
  var t = n.f;
  if ((t & jn) !== 0)
    return !0;
  if (t & Kn && (n.f &= ~hs), (t & Ua) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (So(
        /** @type {Derived} */
        o
      ) && qu(
        /** @type {Derived} */
        o
      ), o.wv > n.wv)
        return !0;
    }
    (t & Ca) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Ha === null && An(n, Dn);
  }
  return !1;
}
function id(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(er !== null && er.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Kn) !== 0 ? id(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? An(o, jn) : (o.f & Dn) !== 0 && An(o, Ua), Si(
        /** @type {Effect} */
        o
      ));
    }
}
function cd(n) {
  var t = ga, a = ya, r = Aa, s = Zt, o = er, l = Jn, i = qa, c = fs, u = n.f;
  ga = /** @type {null | Value[]} */
  null, ya = 0, Aa = null, Zt = (u & (La | _r)) === 0 ? n : null, er = null, Ns(n.ctx), qa = !1, fs = ++os, n.ac !== null && (nr(() => {
    n.ac.abort(_o);
  }), n.ac = null);
  try {
    n.f |= Go;
    var d = (
      /** @type {Function} */
      n.fn
    ), p = d();
    n.f |= gs;
    var v = n.deps, w = Kt?.is_fork;
    if (ga !== null) {
      var k;
      if (w || po(n, ya), v !== null && ya > 0)
        for (v.length = ya + ga.length, k = 0; k < ga.length; k++)
          v[ya + k] = ga[k];
      else
        n.deps = v = ga;
      if (Ei() && (n.f & Ca) !== 0)
        for (k = ya; k < v.length; k++)
          (v[k].reactions ??= []).push(n);
    } else !w && v !== null && ya < v.length && (po(n, ya), v.length = ya);
    if (Lu() && Aa !== null && !qa && v !== null && (n.f & (Kn | Ua | jn)) === 0)
      for (k = 0; k < /** @type {Source[]} */
      Aa.length; k++)
        id(
          Aa[k],
          /** @type {Effect} */
          n
        );
    if (s !== null && s !== n) {
      if (os++, s.deps !== null)
        for (let _ = 0; _ < a; _ += 1)
          s.deps[_].rv = os;
      if (t !== null)
        for (const _ of t)
          _.rv = os;
      Aa !== null && (r === null ? r = Aa : r.push(.../** @type {Source[]} */
      Aa));
    }
    return (n.f & Or) !== 0 && (n.f ^= Or), p;
  } catch (_) {
    return Iu(_);
  } finally {
    n.f ^= Go, ga = t, ya = a, Aa = r, Zt = s, er = o, Ns(l), qa = i, fs = c;
  }
}
function Ph(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = mf.call(a, n);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & Kn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (ga === null || !Yo.call(ga, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Ca) !== 0 && (o.f ^= Ca, o.f &= ~hs), o.v !== In && yi(o), o.ac !== null && nr(() => {
      o.ac.abort(_o), o.ac = null, An(o, jn);
    }), hh(o), po(o, 0);
  }
}
function po(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      Ph(n, a[r]);
}
function Ds(n) {
  var t = n.f;
  if ((t & xa) === 0) {
    An(n, Dn);
    var a = Gt, r = Bo;
    Gt = n, Bo = (t & (La | _r)) === 0;
    try {
      (t & (Oa | Eu)) !== 0 ? Th(n) : Ti(n), td(n);
      var s = cd(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = od;
      var o;
    } finally {
      Bo = r, Gt = a;
    }
  }
}
async function Nr() {
  await Promise.resolve(), ph();
}
function e(n) {
  var t = n.f, a = (t & Kn) !== 0;
  if (Zt !== null && !qa) {
    var r = Gt !== null && (Gt.f & xa) !== 0;
    if (!r && (er === null || !er.has(n))) {
      var s = Zt.deps;
      if ((Zt.f & Go) !== 0)
        n.rv < os && (n.rv = os, ga === null && s !== null && s[ya] === n ? ya++ : ga === null ? ga = [n] : ga.push(n));
      else {
        Zt.deps ??= [], Yo.call(Zt.deps, n) || Zt.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [Zt] : Yo.call(o, Zt) || o.push(Zt);
      }
    }
  }
  if (yr && us.has(n))
    return us.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (yr) {
      var i = l.v;
      return ((l.f & Dn) === 0 && l.reactions !== null || dd(l)) && (i = xi(l)), us.set(l, i), i;
    }
    var c = (l.f & Ca) === 0 && !qa && Zt !== null && (Bo || (Zt.f & Ca) !== 0), u = (l.f & gs) === 0;
    So(l) && (c && (l.f |= Ca), qu(l)), c && !u && (Uu(l), ud(l));
  }
  if (Ha?.has(n))
    return Ha.get(n);
  if ((n.f & Or) !== 0)
    throw n.v;
  return n.v;
}
function ud(n) {
  if (n.f |= Ca, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & Kn) !== 0 && (t.f & Ca) === 0 && (Uu(
        /** @type {Derived} */
        t
      ), ud(
        /** @type {Derived} */
        t
      ));
}
function dd(n) {
  if (n.v === In) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (us.has(t) || (t.f & Kn) !== 0 && dd(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function wn(n) {
  var t = qa;
  try {
    return qa = !0, n();
  } finally {
    qa = t;
  }
}
const zh = ["touchstart", "touchmove"];
function Oh(n) {
  return zh.includes(n);
}
const ao = Symbol("events"), fd = /* @__PURE__ */ new Set(), Zl = /* @__PURE__ */ new Set();
function hd(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || Ql.call(t, o), !o.cancelBubble)
      return nr(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? Ba(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function Ch(n, t, a, r = {}) {
  var s = hd(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function Ct(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = hd(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && xo(() => {
    t.removeEventListener(n, l, o);
  });
}
function X(n, t, a) {
  (t[ao] ??= {})[n] = a;
}
function Bt(n) {
  for (var t = 0; t < n.length; t++)
    fd.add(n[t]);
  for (var a of Zl)
    a(n);
}
let sc = null;
function Ql(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  sc = n;
  var l = 0, i = sc === n && n[ao];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      n[ao] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || n.target, o !== t) {
    wf(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Zt, p = Gt;
    Na(null), tr(null);
    try {
      for (var v, w = []; o !== null && o !== t; ) {
        try {
          var k = o[ao]?.[r];
          k != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && k.call(o, n);
        } catch (_) {
          v ? w.push(_) : v = _;
        }
        if (n.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (v) {
        for (let _ of w)
          queueMicrotask(() => {
            throw _;
          });
        throw v;
      }
    } finally {
      n[ao] = t, delete n.currentTarget, Na(d), tr(p);
    }
  }
}
const Lh = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function Nh(n) {
  return (
    /** @type {string} */
    Lh?.createHTML(n) ?? n
  );
}
function vd(n) {
  var t = xh("template");
  return t.innerHTML = Nh(n.replaceAll("<!>", "<!---->")), t.content;
}
function js(n, t) {
  var a = (
    /** @type {Effect} */
    Gt
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function E(n, t) {
  var a = (t & zu) !== 0, r = (t & Xf) !== 0, s, o = !n.startsWith("<!>");
  return () => {
    s === void 0 && (s = vd(o ? n : "<!>" + n), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ fr(s)));
    var l = (
      /** @type {TemplateNode} */
      r || Ju ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ fr(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      js(i, c);
    } else
      js(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Ih(n, t, a = "svg") {
  var r = !n.startsWith("<!>"), s = (t & zu) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        vd(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ fr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ fr(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ fr(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ fr(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ fr(u)
      ), p = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      js(d, p);
    } else
      js(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Zn(n, t) {
  return /* @__PURE__ */ Ih(n, t, "svg");
}
function fn(n = "") {
  {
    var t = gr(n + "");
    return js(t, t), t;
  }
}
function ta() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = gr();
  return n.append(t, a), js(t, a), n;
}
function b(n, t) {
  n !== null && n.before(
    /** @type {Node} */
    t
  );
}
let $l = !0;
function L(n, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (n[Xl] ??= n.nodeValue) && (n[Xl] = a, n.nodeValue = `${a}`);
}
function Dh(n, t) {
  return jh(n, t);
}
const Ro = /* @__PURE__ */ new Map();
function jh(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  bh();
  var c = void 0, u = Mh(() => {
    var d = a ?? t.appendChild(gr());
    lh(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (w) => {
        jt({});
        var k = (
          /** @type {ComponentContext} */
          Jn
        );
        o && (k.c = o), s && (r.$$events = s), $l = l, c = n(w, r) || {}, $l = !0, Ft();
      },
      i
    );
    var p = /* @__PURE__ */ new Set(), v = (w) => {
      for (var k = 0; k < w.length; k++) {
        var _ = w[k];
        if (!p.has(_)) {
          p.add(_);
          var m = Oh(_);
          for (const T of [t, document]) {
            var x = Ro.get(T);
            x === void 0 && (x = /* @__PURE__ */ new Map(), Ro.set(T, x));
            var S = x.get(_);
            S === void 0 ? (T.addEventListener(_, Ql, { passive: m }), x.set(_, 1)) : x.set(_, S + 1);
          }
        }
      }
    };
    return v(cl(fd)), Zl.add(v), () => {
      for (var w of p)
        for (const m of [t, document]) {
          var k = (
            /** @type {Map<string, number>} */
            Ro.get(m)
          ), _ = (
            /** @type {number} */
            k.get(w)
          );
          --_ == 0 ? (m.removeEventListener(w, Ql), k.delete(w), k.size === 0 && Ro.delete(m)) : k.set(w, _);
        }
      Zl.delete(v), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return Fh.set(c, u), c;
}
let Fh = /* @__PURE__ */ new WeakMap();
class fl {
  /** @type {TemplateNode} */
  anchor;
  /** @type {Map<Batch, Key>} */
  #e = /* @__PURE__ */ new Map();
  /**
   * Map of keys to effects that are currently rendered in the DOM.
   * These effects are visible and actively part of the document tree.
   * Example:
   * ```
   * {#if condition}
   * 	foo
   * {:else}
   * 	bar
   * {/if}
   * ```
   * Can result in the entries `true->Effect` and `false->Effect`
   * @type {Map<Key, Effect>}
   */
  #n = /* @__PURE__ */ new Map();
  /**
   * Similar to #onscreen with respect to the keys, but contains branches that are not yet
   * in the DOM, because their insertion is deferred.
   * @type {Map<Key, Branch>}
   */
  #t = /* @__PURE__ */ new Map();
  /**
   * Keys of effects that are currently outroing
   * @type {Set<Key>}
   */
  #l = /* @__PURE__ */ new Set();
  /**
   * Whether to pause (i.e. outro) on change, or destroy immediately.
   * This is necessary for `<svelte:element>`
   */
  #r = !0;
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, a = !0) {
    this.anchor = t, this.#r = a;
  }
  /**
   * @param {Batch} batch
   */
  #o = (t) => {
    if (this.#e.has(t)) {
      var a = (
        /** @type {Key} */
        this.#e.get(t)
      ), r = this.#n.get(a);
      if (r)
        Jo(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (Jo(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (ma(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            Ai(l, u), u.append(gr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            ma(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), ds(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #a = (t) => {
    this.#e.delete(t);
    const a = Array.from(this.#e.values());
    for (const [r, s] of this.#t)
      a.includes(r) || (ma(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, a) {
    var r = (
      /** @type {Batch} */
      Kt
    ), s = $u();
    if (a && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = gr();
        o.append(l), this.#t.set(t, {
          effect: Pa(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Pa(() => a(this.anchor))
        );
    if (this.#e.set(r, t), s) {
      for (const [i, c] of this.#n)
        i === t ? r.unskip_effect(c) : r.skip_effect(c);
      for (const [i, c] of this.#t)
        i === t ? r.unskip_effect(c.effect) : r.skip_effect(c.effect);
      r.oncommit(this.#o), r.ondiscard(this.#a);
    } else
      this.#o(r);
  }
}
function K(n, t, a = !1) {
  var r = new fl(n), s = a ? br : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  Ws(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Bh = Symbol("NaN");
function go(n, t, a) {
  var r = new fl(n);
  Ws(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Bh), r.ensure(s, a);
  });
}
function Fa(n, t) {
  return t;
}
function Hh(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let p = t[i];
    ds(
      p,
      () => {
        if (o) {
          if (o.pending.delete(p), o.done.add(p), o.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            ei(n, cl(o.done)), v.delete(o), v.size === 0 && (n.outrogroups = null);
          }
        } else
          l -= 1;
      },
      !1
    );
  }
  if (l === 0) {
    var c = r.length === 0 && a !== null;
    if (c) {
      var u = (
        /** @type {Element} */
        a
      ), d = (
        /** @type {Element} */
        u.parentNode
      );
      yh(d), d.append(u), n.items.clear();
    }
    ei(n, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (n.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function ei(n, t, a = !0) {
  var r;
  if (n.pending.size > 0) {
    r = /* @__PURE__ */ new Set();
    for (const l of n.pending.values())
      for (const i of l)
        r.add(
          /** @type {EachItem} */
          n.items.get(i).e
        );
  }
  for (var s = 0; s < t.length; s++) {
    var o = t[s];
    if (r?.has(o)) {
      o.f |= Qa;
      const l = document.createDocumentFragment();
      Ai(o, l);
    } else
      ma(t[s], a);
  }
}
var oc;
function xt(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), c = (t & Pu) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      n
    );
    l = u.appendChild(gr());
  }
  var d = null, p = /* @__PURE__ */ bo(() => {
    var T = a();
    return (
      /** @type {V[]} */
      il(T) ? T : T == null ? [] : cl(T)
    );
  }), v, w = /* @__PURE__ */ new Map(), k = !0;
  function _(T) {
    (S.effect.f & xa) === 0 && (S.pending.delete(T), S.fallback = d, qh(S, v, l, t, r), d !== null && (v.length === 0 ? (d.f & Qa) === 0 ? Jo(d) : (d.f ^= Qa, ro(d, null, l)) : ds(d, () => {
      d = null;
    })));
  }
  function m(T) {
    S.pending.delete(T);
  }
  var x = Ws(() => {
    v = /** @type {V[]} */
    e(p);
    for (var T = v.length, R = /* @__PURE__ */ new Set(), C = (
      /** @type {Batch} */
      Kt
    ), A = $u(), z = 0; z < T; z += 1) {
      var j = v[z], I = r(j, z), M = k ? null : i.get(I);
      M ? (M.v && Is(M.v, j), M.i && Is(M.i, z), A && C.unskip_effect(M.e)) : (M = Uh(
        i,
        k ? l : oc ??= gr(),
        j,
        I,
        z,
        s,
        t,
        a
      ), k || (M.e.f |= Qa), i.set(I, M)), R.add(I);
    }
    if (T === 0 && o && !d && (k ? d = Pa(() => o(l)) : (d = Pa(() => o(oc ??= gr())), d.f |= Qa)), T > R.size && Tf(), !k)
      if (w.set(C, R), A) {
        for (const [D, H] of i)
          R.has(D) || C.skip_effect(H.e);
        C.oncommit(_), C.ondiscard(m);
      } else
        _(C);
    e(p);
  }), S = { effect: x, items: i, pending: w, outrogroups: null, fallback: d };
  k = !1;
}
function $s(n) {
  for (; n !== null && (n.f & La) === 0; )
    n = n.next;
  return n;
}
function qh(n, t, a, r, s) {
  var o = (r & Ff) !== 0, l = t.length, i = n.items, c = $s(n.effect.first), u, d = null, p, v = [], w = [], k, _, m, x;
  if (o)
    for (x = 0; x < l; x += 1)
      k = t[x], _ = s(k, x), m = /** @type {EachItem} */
      i.get(_).e, (m.f & Qa) === 0 && (m.nodes?.a?.measure(), (p ??= /* @__PURE__ */ new Set()).add(m));
  for (x = 0; x < l; x += 1) {
    if (k = t[x], _ = s(k, x), m = /** @type {EachItem} */
    i.get(_).e, n.outrogroups !== null)
      for (const M of n.outrogroups)
        M.pending.delete(m), M.done.delete(m);
    if ((m.f & ca) !== 0 && (Jo(m), o && (m.nodes?.a?.unfix(), (p ??= /* @__PURE__ */ new Set()).delete(m))), (m.f & Qa) !== 0)
      if (m.f ^= Qa, m === c)
        ro(m, null, a);
      else {
        var S = d ? d.next : c;
        m === n.effect.last && (n.effect.last = m.prev), m.prev && (m.prev.next = m.next), m.next && (m.next.prev = m.prev), Tr(n, d, m), Tr(n, m, S), ro(m, S, a), d = m, v = [], w = [], c = $s(d.next);
        continue;
      }
    if (m !== c) {
      if (u !== void 0 && u.has(m)) {
        if (v.length < w.length) {
          var T = w[0], R;
          d = T.prev;
          var C = v[0], A = v[v.length - 1];
          for (R = 0; R < v.length; R += 1)
            ro(v[R], T, a);
          for (R = 0; R < w.length; R += 1)
            u.delete(w[R]);
          Tr(n, C.prev, A.next), Tr(n, d, C), Tr(n, A, T), c = T, d = A, x -= 1, v = [], w = [];
        } else
          u.delete(m), ro(m, c, a), Tr(n, m.prev, m.next), Tr(n, m, d === null ? n.effect.first : d.next), Tr(n, d, m), d = m;
        continue;
      }
      for (v = [], w = []; c !== null && c !== m; )
        (u ??= /* @__PURE__ */ new Set()).add(c), w.push(c), c = $s(c.next);
      if (c === null)
        continue;
    }
    (m.f & Qa) === 0 && v.push(m), d = m, c = $s(m.next);
  }
  if (n.outrogroups !== null) {
    for (const M of n.outrogroups)
      M.pending.size === 0 && (ei(n, cl(M.done)), n.outrogroups?.delete(M));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var z = [];
    if (u !== void 0)
      for (m of u)
        (m.f & ca) === 0 && z.push(m);
    for (; c !== null; )
      (c.f & ca) === 0 && c !== n.fallback && z.push(c), c = $s(c.next);
    var j = z.length;
    if (j > 0) {
      var I = (r & Pu) !== 0 && l === 0 ? a : null;
      if (o) {
        for (x = 0; x < j; x += 1)
          z[x].nodes?.a?.measure();
        for (x = 0; x < j; x += 1)
          z[x].nodes?.a?.fix();
      }
      Hh(n, z, I);
    }
  }
  o && Ba(() => {
    if (p !== void 0)
      for (m of p)
        m.nodes?.a?.apply();
  });
}
function Uh(n, t, a, r, s, o, l, i) {
  var c = (l & Df) !== 0 ? (l & Bf) === 0 ? /* @__PURE__ */ mh(a, !1, !1) : vs(a) : null, u = (l & jf) !== 0 ? vs(s) : null;
  return {
    v: c,
    i: u,
    e: Pa(() => (o(t, c ?? a, u ?? s, i), () => {
      n.delete(r);
    }))
  };
}
function ro(n, t, a) {
  if (n.nodes)
    for (var r = n.nodes.start, s = n.nodes.end, o = t && (t.f & Qa) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ yo(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function Tr(n, t, a) {
  t === null ? n.effect.first = a : t.next = a, a === null ? n.effect.last = t : a.prev = t;
}
function Mo(n, t, ...a) {
  var r = new fl(n);
  Ws(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, br);
}
function Wh(n, t, a) {
  var r = new fl(n);
  Ws(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, br);
}
const Yh = () => performance.now(), hr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => Yh(),
  tasks: /* @__PURE__ */ new Set()
};
function pd() {
  const n = hr.now();
  hr.tasks.forEach((t) => {
    t.c(n) || (hr.tasks.delete(t), t.f());
  }), hr.tasks.size !== 0 && hr.tick(pd);
}
function Kh(n) {
  let t;
  return hr.tasks.size === 0 && hr.tick(pd), {
    promise: new Promise((a) => {
      hr.tasks.add(t = { c: n, f: a });
    }),
    abort() {
      hr.tasks.delete(t);
    }
  };
}
function Po(n, t) {
  nr(() => {
    n.dispatchEvent(new CustomEvent(t));
  });
}
function Gh(n) {
  if (n === "float") return "cssFloat";
  if (n === "offset") return "cssOffset";
  if (n.startsWith("--")) return n;
  const t = n.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function lc(n) {
  const t = {}, a = n.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = Gh(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Xh = (n) => n;
function Vh(n, t, a) {
  var r = (
    /** @type {Effect} */
    Gt
  ), s = (
    /** @type {EffectNodes} */
    r.nodes
  ), o, l, i, c = null;
  s.a ??= {
    element: n,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = t()(this.element, { from: o, to: l }, a?.());
        i = Zo(
          this.element,
          u,
          void 0,
          1,
          () => {
          },
          () => {
            i?.abort(), i = void 0;
          }
        );
      }
    },
    fix() {
      if (!n.getAnimations().length) {
        var { position: u, width: d, height: p } = getComputedStyle(n);
        if (u !== "absolute" && u !== "fixed") {
          var v = (
            /** @type {HTMLElement | SVGElement} */
            n.style
          );
          c = {
            position: v.position,
            width: v.width,
            height: v.height,
            transform: v.transform
          }, v.position = "absolute", v.width = d, v.height = p;
          var w = n.getBoundingClientRect();
          if (o.left !== w.left || o.top !== w.top) {
            var k = `translate(${o.left - w.left}px, ${o.top - w.top}px)`;
            v.transform = v.transform ? `${v.transform} ${k}` : k;
          }
        }
      }
    },
    unfix() {
      if (c) {
        var u = (
          /** @type {HTMLElement | SVGElement} */
          n.style
        );
        u.position = c.position, u.width = c.width, u.height = c.height, u.transform = c.transform;
      }
    }
  }, s.a.element = n;
}
function ka(n, t, a, r) {
  var s = (n & Yf) !== 0, o = (n & Kf) !== 0, l = s && o, i = (n & Gf) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, p = t.style.overflow, v, w;
  function k() {
    return nr(() => u ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var _ = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        w?.abort(), w?.reset?.();
        return;
      }
      o || v?.abort(), v = Zo(
        t,
        k(),
        w,
        1,
        () => {
          Po(t, "introstart");
        },
        () => {
          Po(t, "introend"), v?.abort(), v = u = void 0, t.style.overflow = p;
        }
      );
    },
    out(T) {
      if (!o) {
        T?.(), u = void 0;
        return;
      }
      t.inert = !0, w = Zo(
        t,
        k(),
        v,
        0,
        () => {
          Po(t, "outrostart");
        },
        () => {
          Po(t, "outroend"), T?.();
        }
      );
    },
    stop: () => {
      v?.abort(), w?.abort();
    }
  }, m = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Gt
  );
  if ((m.nodes.t ??= []).push(_), s && $l) {
    var x = i;
    if (!x) {
      for (var S = (
        /** @type {Effect | null} */
        m.parent
      ); S && (S.f & br) !== 0; )
        for (; (S = S.parent) && (S.f & Oa) === 0; )
          ;
      x = !S || (S.f & gs) !== 0;
    }
    x && Us(() => {
      wn(() => _.in());
    });
  }
}
function Zo(n, t, a, r, s, o) {
  var l = r === 1;
  if (Ss(t)) {
    var i, c = !1;
    return Ba(() => {
      if (!c) {
        var x = t({ direction: l ? "in" : "out" });
        i = Zo(n, x, a, r, s, o);
      }
    }), {
      abort: () => {
        c = !0, i?.abort();
      },
      deactivate: () => i.deactivate(),
      reset: () => i.reset(),
      t: () => i.t()
    };
  }
  if (a?.deactivate(), !t?.duration && !t?.delay)
    return s(), o(), {
      abort: Qt,
      deactivate: Qt,
      reset: Qt,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: p, easing: v = Xh } = t;
  var w = [];
  if (l && a === void 0 && (p && p(0, 1), d)) {
    var k = lc(d(0, 1));
    w.push(k, k);
  }
  var _ = () => 1 - r, m = n.animate(w, { duration: u, fill: "forwards" });
  return m.onfinish = () => {
    m.cancel(), s();
    var x = a?.t() ?? 1 - r;
    a?.abort();
    var S = r - x, T = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), R = [];
    if (T > 0) {
      var C = !1;
      if (d)
        for (var A = Math.ceil(T / 16.666666666666668), z = 0; z <= A; z += 1) {
          var j = x + S * v(z / A), I = lc(d(j, 1 - j));
          R.push(I), C ||= I.overflow === "hidden";
        }
      C && (n.style.overflow = "hidden"), _ = () => {
        var M = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          m.currentTime
        );
        return x + S * v(M / T);
      }, p && Kh(() => {
        if (m.playState !== "running") return !1;
        var M = _();
        return p(M, 1 - M), !0;
      });
    }
    m = n.animate(R, { duration: T, fill: "forwards" }), m.onfinish = () => {
      _ = () => r, p?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      m && (m.cancel(), m.effect = null, m.onfinish = Qt);
    },
    deactivate: () => {
      o = Qt;
    },
    reset: () => {
      r === 0 && p?.(1, 0);
    },
    t: () => _()
  };
}
function Rn(n, t, a) {
  Us(() => {
    var r = wn(() => t(n, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function gd(n) {
  var t, a, r = "";
  if (typeof n == "string" || typeof n == "number") r += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (t = 0; t < s; t++) n[t] && (a = gd(n[t])) && (r && (r += " "), r += a);
  } else for (a in n) n[a] && (r && (r += " "), r += a);
  return r;
}
function Jh() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = gd(n)) && (r && (r += " "), r += t);
  return r;
}
function hl(n) {
  return typeof n == "object" ? Jh(n) : n ?? "";
}
const ic = [...` 	
\r\f \v\uFEFF`];
function Zh(n, t, a) {
  var r = n == null ? "" : "" + n;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || ic.includes(r[l - 1])) && (i === r.length || ic.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function cc(n, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(n)) {
    var o = n[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function Qh(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += cc(r)), s && (a += cc(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Ye(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[Kl]
  );
  if (l !== a || l === void 0) {
    var i = Zh(a, r, o);
    i == null ? n.removeAttribute("class") : t ? n.className = i : n.setAttribute("class", i), n[Kl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && n.classList.toggle(c, u);
    }
  return o;
}
function xl(n, t = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    t[s] !== o && (a[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
  }
}
function Jt(n, t, a, r) {
  var s = (
    /** @type {any} */
    n[Gl]
  );
  if (s !== t) {
    var o = Qh(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[Gl] = t;
  } else r && (Array.isArray(r) ? (xl(n, a?.[0], r[0]), xl(n, a?.[1], r[1], "important")) : xl(n, a, r));
  return r;
}
function so(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!il(t))
      return Zf();
    for (var r of n.options)
      r.selected = t.includes(uc(r));
    return;
  }
  for (r of n.options) {
    var s = uc(r);
    if (_h(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (n.selectedIndex = -1);
}
function zo(n) {
  var t = new MutationObserver(() => {
    "__value" in n && so(n, n.__value);
  });
  t.observe(n, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), xo(() => {
    t.disconnect();
  });
}
function uc(n) {
  return "__value" in n ? n.__value : n.value;
}
const $h = Symbol("is custom element"), ev = Symbol("is html"), tv = Mf ? "progress" : "PROGRESS";
function vr(n, t) {
  var a = Ri(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== tv) || (n.value = t ?? "");
}
function nv(n, t) {
  var a = Ri(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function ve(n, t, a, r) {
  var s = Ri(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[Sf] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && av(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function Ri(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[Au] ??= {
      [$h]: n.nodeName.includes("-"),
      [ev]: n.namespaceURI === Vf
    }
  );
}
var dc = /* @__PURE__ */ new Map();
function av(n) {
  var t = n.getAttribute("is") || n.nodeName, a = dc.get(t);
  if (a) return a;
  dc.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = _f(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = _i(s);
  }
  return a;
}
function ps(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Fu(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = kl(n) ? Sl(o) : o, a(o), Kt !== null && r.add(Kt), await Nr(), o !== (o = t())) {
      var l = n.selectionStart, i = n.selectionEnd, c = n.value.length;
      if (n.value = o ?? "", i !== null) {
        var u = n.value.length;
        l === i && i === c && u > c ? (n.selectionStart = u, n.selectionEnd = u) : (n.selectionStart = l, n.selectionEnd = Math.min(i, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  wn(t) == null && n.value && (a(kl(n) ? Sl(n.value) : n.value), Kt !== null && r.add(Kt)), ko(() => {
    var s = t();
    if (n === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Kt
      );
      if (r.has(o))
        return;
    }
    kl(n) && s === Sl(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
  });
}
function rv(n, t, a = t) {
  Fu(n, "change", (r) => {
    var s = r ? n.defaultChecked : n.checked;
    a(s);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  wn(t) == null && a(n.checked), ko(() => {
    var r = t();
    n.checked = !!r;
  });
}
function kl(n) {
  var t = n.type;
  return t === "number" || t === "range";
}
function Sl(n) {
  return n === "" ? null : +n;
}
class Pi {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #n;
  /** @type {ResizeObserverOptions} */
  #t;
  /** @static */
  static entries = /* @__PURE__ */ new WeakMap();
  /** @param {ResizeObserverOptions} options */
  constructor(t) {
    this.#t = t;
  }
  /**
   * @param {Element} element
   * @param {(entry: ResizeObserverEntry) => any} listener
   */
  observe(t, a) {
    var r = this.#e.get(t) || /* @__PURE__ */ new Set();
    return r.add(a), this.#e.set(t, r), this.#l().observe(t, this.#t), () => {
      var s = this.#e.get(t);
      s.delete(a), s.size === 0 && (this.#e.delete(t), this.#n.unobserve(t));
    };
  }
  #l() {
    return this.#n ?? (this.#n = new ResizeObserver(
      /** @param {any} entries */
      (t) => {
        for (var a of t) {
          Pi.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var sv = /* @__PURE__ */ new Pi({
  box: "border-box"
});
function Ir(n, t, a) {
  var r = sv.observe(n, () => a(n[t]));
  Us(() => (wn(() => a(n[t])), r));
}
function Ml(n, t) {
  return n === t || n?.[Cr] === t;
}
function Gn(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    Jn.r
  ), o = (
    /** @type {Effect} */
    Gt
  );
  return Us(() => {
    var l, i;
    return ko(() => {
      l = i, i = [], wn(() => {
        Ml(a(...i), n) || (t(n, ...i), l && Ml(a(...l), n) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Yl; )
        c = c.parent;
      const u = () => {
        i && Ml(a(...i), n) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), n;
}
function ov(n, t, a = t) {
  var r = n === "x", s = () => nr(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  ko(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Us(s), xo(() => {
    removeEventListener("scroll", s);
  });
}
function md(n, t) {
  sh(window, ["resize"], () => nr(() => t(window[n])));
}
const lv = {
  get(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (Ss(r) && (r = r()), typeof r == "object" && r !== null && t in r) return r[t];
    }
  },
  set(n, t, a) {
    let r = n.props.length;
    for (; r--; ) {
      let s = n.props[r];
      Ss(s) && (s = s());
      const o = zr(s, t);
      if (o && o.set)
        return o.set(a), !0;
    }
    return !1;
  },
  getOwnPropertyDescriptor(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (Ss(r) && (r = r()), typeof r == "object" && r !== null && t in r) {
        const s = zr(r, t);
        return s && !s.configurable && (s.configurable = !0), s;
      }
    }
  },
  has(n, t) {
    if (t === Cr || t === Tu) return !1;
    for (let a of n.props)
      if (Ss(a) && (a = a()), a != null && t in a) return !0;
    return !1;
  },
  ownKeys(n) {
    const t = [];
    for (let a of n.props)
      if (Ss(a) && (a = a()), !!a) {
        for (const r in a)
          t.includes(r) || t.push(r);
        for (const r of Object.getOwnPropertySymbols(a))
          t.includes(r) || t.push(r);
      }
    return t;
  }
};
function iv(...n) {
  return new Proxy({ props: n }, lv);
}
function se(n, t, a, r) {
  var s = !0, o = (a & Uf) !== 0, l = (a & Wf) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ vo(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? wn(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let p;
  if (o) {
    var v = Cr in n || Tu in n;
    p = zr(n, t)?.set ?? (v && t in n ? (R) => n[t] = R : void 0);
  }
  var w, k = !1;
  o ? [w, k] = ah(() => (
    /** @type {V} */
    n[t]
  )) : w = /** @type {V} */
  n[t], w === void 0 && r !== void 0 && (w = d(), p && (Of(), p(w)));
  var _;
  if (_ = () => {
    var R = (
      /** @type {V} */
      n[t]
    );
    return R === void 0 ? d() : (c = !0, R);
  }, (a & qf) === 0)
    return _;
  if (p) {
    var m = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(R, C) {
        return arguments.length > 0 ? ((!C || m || k) && p(C ? _() : R), R) : _();
      })
    );
  }
  var x = !1, S = ((a & Hf) !== 0 ? vo : bo)(() => (x = !1, _()));
  o && e(S);
  var T = (
    /** @type {Effect} */
    Gt
  );
  return (
    /** @type {() => V} */
    (function(R, C) {
      if (arguments.length > 0) {
        const A = C ? e(S) : o ? qt(R) : R;
        return g(S, A), x = !0, i !== void 0 && (i = A), R;
      }
      return yr && x || (T.f & xa) !== 0 ? S.v : e(S);
    })
  );
}
function bn(n) {
  Jn === null && Ru(), zt(() => {
    const t = wn(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function cv(n) {
  Jn === null && Ru(), bn(() => () => wn(n));
}
const uv = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(uv);
const ti = "http://www.w3.org/2000/svg", ts = {
  refThickness: 20,
  refFactor: 1.4,
  refDispersion: 7,
  refFresnelRange: 30,
  refFresnelHardness: 20,
  refFresnelFactor: 20,
  glareRange: 30,
  glareHardness: 20,
  glareFactor: 90,
  glareConvergence: 50,
  glareOppositeFactor: 80,
  glareAngle: -45,
  blurRadius: 1,
  blurEdge: !0,
  tint: { r: 255, g: 255, b: 255, a: 0 },
  tintLight: { r: 255, g: 255, b: 255, a: 0 },
  shadowExpand: 25,
  shadowFactor: 15,
  shadowX: 0,
  shadowY: -10,
  shapeRadius: 80,
  shapeRoundness: 5
}, pr = {
  ...ts,
  refFactor: 2,
  refFresnelRange: 0,
  glareRange: 14,
  glareHardness: 0,
  glareFactor: 120,
  glareConvergence: 100,
  blurRadius: 2,
  tintLight: { r: 255, g: 255, b: 255, a: 0.13 },
  sheet: { r: 22, g: 22, b: 26, a: 0.42 },
  sheetLight: { r: 255, g: 255, b: 255, a: 0.6 },
  shadowFactor: 50,
  shapeRoundness: 2,
  saturation: 130,
  control: { r: 255, g: 255, b: 255, a: 0.08 },
  controlLight: { r: 255, g: 255, b: 255, a: 0.81 },
  ink: { r: 237, g: 238, b: 242, a: 1 },
  inkLight: { r: 28, g: 28, b: 28, a: 1 },
  tally: { r: 16, g: 16, b: 21, a: 0.32 },
  tallyLight: { r: 255, g: 255, b: 255, a: 0.82 },
  tallyInk: { r: 237, g: 238, b: 242, a: 1 },
  tallyInkLight: { r: 28, g: 28, b: 28, a: 1 },
  tallyHeight: 44,
  headerTop: 14,
  headerSide: 650,
  pageTop: 14
}, dv = [
  { dark: "tint", light: "tintLight", base: ts },
  { dark: "sheet", light: "sheetLight", base: pr },
  { dark: "control", light: "controlLight", base: pr },
  { dark: "ink", light: "inkLight", base: pr },
  { dark: "tally", light: "tallyLight", base: pr },
  { dark: "tallyInk", light: "tallyInkLight", base: pr }
], ni = /* @__PURE__ */ new Set();
let za = { ...pr };
function fv() {
  return za;
}
function El(n) {
  za = pv(n), zi();
  for (const t of ni) t(za);
  return za;
}
function hv(n) {
  return ni.add(n), () => ni.delete(n);
}
function oo(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function vv(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: Wn(oo(n.r, t.r), 0, 255),
    g: Wn(oo(n.g, t.g), 0, 255),
    b: Wn(oo(n.b, t.b), 0, 255),
    a: Wn(oo(n.a, t.a), 0, 1)
  };
}
function pv(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(pr))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = vv(t[r], s) : a[r] = oo(t[r], s);
  return a;
}
function Ta({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${Tn(r, 3)})`;
}
function Tn(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function fc(n, t) {
  const a = 0.4 + Wn(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - Wn(t, 0, 100) / 100) };
}
function hc(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? Wn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return Wn(o ** (0.1 + Wn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const gv = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function mv(n, t, a) {
  const r = Wn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let w = 0; w <= u; w++) {
    const k = w / u * (Math.PI / 2);
    d.push([l * Math.cos(k) ** (2 / r), l * Math.sin(k) ** (2 / r)]);
  }
  const p = [], v = (w, k, _, m) => {
    let x = Math.atan2(w, -k);
    x < 0 && (x += Math.PI * 2);
    let S = Math.atan2(m, _);
    S < 0 && (S += Math.PI * 2);
    const T = Tn(hc(S, a), 3);
    p.push(`rgba(255, 255, 255, ${T}) ${Tn(x / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [w, k, _] of gv)
    for (let m = 0; m <= u; m++) {
      const [x, S] = d[_ ? u - m : m];
      v(w * (i + x), k * (c + S), w * x ** (r - 1), -k * S ** (r - 1));
    }
  return p.push(`rgba(255, 255, 255, ${Tn(hc(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${p.join(", ")})`;
}
function zi() {
  const n = za, t = document.documentElement.style, a = fc(n.refFresnelRange, n.refFresnelHardness), r = fc(n.glareRange, n.glareHardness);
  t.setProperty("--glass-blur", `${Tn(n.blurRadius)}px`), t.setProperty("--glass-saturate", `${Tn(Math.max(n.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Ta(n.tint)), t.setProperty("--glass-tint-light", Ta(n.tintLight)), t.setProperty("--glass-tint-sheet-dark", Ta(n.sheet)), t.setProperty("--glass-tint-sheet-light", Ta(n.sheetLight)), t.setProperty("--glass-ctl-dark", Ta(n.control)), t.setProperty("--glass-ctl-light", Ta(n.controlLight)), t.setProperty("--glass-text-dark", Ta(n.ink)), t.setProperty("--glass-text-light", Ta(n.inkLight)), t.setProperty("--glass-tint-tally-dark", Ta(n.tally)), t.setProperty("--glass-tint-tally-light", Ta(n.tallyLight)), t.setProperty("--glass-text-tally-dark", Ta(n.tallyInk)), t.setProperty("--glass-text-tally-light", Ta(n.tallyInkLight)), t.setProperty("--glass-tally-h", `${Tn(Math.max(n.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Tn(Math.max(n.headerTop, 0))}px`), t.setProperty("--header-side", `${Tn(Math.max(n.headerSide, 0))}px`), t.setProperty("--page-top", `${Tn(Math.max(n.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Tn(n.shadowX)}px ${Tn(-n.shadowY)}px ${Tn(n.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Tn(Wn(n.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Tn(n.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Tn(Math.log2(Wn(n.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Tn(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${Tn(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Tn(Wn(n.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Tn(r.width)}px`), t.setProperty("--glass-glare-blur", `${Tn(r.blur)}px`);
}
function Wn(n, t, a) {
  return n < t ? t : n > a ? a : n;
}
function wv(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const _v = 0.75;
function bv(n, t, a) {
  const r = n / 2, s = t / 2, o = Wn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (v, w) => wv(v - r, w - s, r, s, l, o), d = 256, p = new Float32Array(d + 1);
  for (let v = 0; v <= d; v++) {
    const w = 1 - v / d, k = Math.asin(Wn(w * w, 0, 1)), _ = Math.asin(Wn(Math.sin(k) / c, 0, 1));
    p[v] = Math.tan(k - _) * i;
  }
  return (v, w) => {
    const k = Math.max(-u(v, w), _v);
    if (k >= i) return null;
    const _ = p[Math.round(k / i * d)];
    if (_ === 0) return null;
    const m = 0.75, x = u(v + m, w) - u(v - m, w), S = u(v, w + m) - u(v, w - m), T = Math.hypot(x, S);
    if (T === 0) return null;
    const R = -_ / T;
    return { dx: x * R, dy: S * R };
  };
}
function yv(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, p = new Float32Array(d), v = new Float32Array(d);
  let w = 0;
  for (let _ = 0; _ < o; _++)
    for (let m = 0; m < s; m++) {
      const x = r((m + 0.5) / a, (_ + 0.5) / a);
      if (!x) continue;
      const S = _ * s + m;
      p[S] = x.dx, v[S] = x.dy;
      const T = Math.hypot(x.dx, x.dy);
      T > w && (w = T);
    }
  const k = w > 0 ? 127 / w : 0;
  for (let _ = 0; _ < d; _++) {
    const m = _ * 4;
    u[m] = 128 + Wn(Math.round(p[_] * k), -127, 127), u[m + 1] = 128 + Wn(Math.round(v[_] * k), -127, 127), u[m + 2] = 128, u[m + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: w * 2 };
}
const Tl = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Al(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Tn(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const xv = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let _s = null, kv = 0;
function Sv() {
  if (_s) return _s;
  const n = document.createElementNS(ti, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), _s = document.createElementNS(ti, "defs"), n.appendChild(_s), document.body.appendChild(n), _s.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${xv}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, _s;
}
function Pn(n) {
  const t = `glass-refract-${++kv}`, a = document.createElementNS(ti, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), Sv().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const p = matchMedia("(pointer: coarse)").matches;
  function v() {
    n.style.setProperty("--glass-pre", za.blurEdge ? "" : d), n.style.setProperty("--glass-post", za.blurEdge ? d : "");
  }
  function w() {
    const C = getComputedStyle(n), A = C.borderTopLeftRadius, z = Number.parseFloat(C.getPropertyValue("--glass-roundness"));
    return {
      ...za,
      shapeRadius: A.endsWith("px") ? Number.parseFloat(A) : za.shapeRadius,
      shapeRoundness: z ? 2 ** z : za.shapeRoundness
    };
  }
  function k() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", mv(r, s, w()));
  }
  function _() {
    if (r < 2 || s < 2) return;
    const C = w(), A = yv(r, s, o, bv(r, s, C)), z = C.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${A.url}" result="map"/>` + Al(A.scale * (1 + z), Tl[0], "r") + Al(A.scale, Tl[1], "g") + Al(A.scale * (1 - z), Tl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, v();
    const j = getComputedStyle(n).backdropFilter.includes("url(");
    j || (d = "", v()), n.classList.toggle("bends", j), u = c.map((I) => za[I]).join(" ");
  }
  function m() {
    p || i || (i = requestAnimationFrame(() => {
      i = 0, _();
    }));
  }
  const x = new ResizeObserver(([C]) => {
    const A = C.borderBoxSize?.[0], z = A ? { w: Math.round(A.inlineSize), h: Math.round(A.blockSize) } : { w: Math.round(C.contentRect.width), h: Math.round(C.contentRect.height) };
    z.w === r && z.h === s || (r = z.w, s = z.h, k(), m());
  });
  x.observe(n);
  let S = null;
  function T() {
    S?.removeEventListener("change", T), o = devicePixelRatio, S = matchMedia(`(resolution: ${o}dppx)`), S.addEventListener("change", T), m();
  }
  T();
  const R = hv(() => {
    k(), c.map((C) => za[C]).join(" ") !== u ? m() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), R(), x.disconnect(), S.removeEventListener("change", T), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
const wd = "photos.theme", _d = "dark", Mv = { dark: "#000000", light: "#ffffff" };
function bd(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", Mv[n]), n;
}
function Oi() {
  return document.documentElement.dataset.theme === "light" ? "light" : _d;
}
function Ev() {
  const n = localStorage.getItem(wd);
  return bd(n === "dark" || n === "light" ? n : _d);
}
function Ci(n) {
  return localStorage.setItem(wd, n), bd(n);
}
var Tv = /* @__PURE__ */ Zn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Av = /* @__PURE__ */ Zn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Rv = /* @__PURE__ */ E('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function ai(n, t) {
  jt(t, !0);
  let a = /* @__PURE__ */ V(qt(Oi()));
  const r = /* @__PURE__ */ q(() => e(a) === "dark" ? "White background" : "Black background");
  var s = Rv(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = Tv();
      b(u, d);
    }, c = (u) => {
      var d = Av();
      b(u, d);
    };
    K(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  N(() => {
    ve(s, "title", e(r)), ve(s, "aria-label", e(r));
  }), X("click", s, () => g(a, Ci(e(a) === "dark" ? "light" : "dark"), !0)), b(n, s), Ft();
}
Bt(["click"]);
var Pv = /* @__PURE__ */ E('<h1 class="svelte-1i8pk67"> </h1>'), zv = /* @__PURE__ */ E('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Eo(n, t) {
  jt(t, !0);
  let a = se(t, "title", 3, "Add photos"), r = se(t, "children", 3, void 0), s = se(t, "wide", 3, !1), o = se(t, "height", 15, 0);
  var l = zv();
  let i;
  var c = f(l), u = f(c), d = f(u), p = h(u, 2), v = f(p);
  {
    var w = (x) => {
      var S = ta(), T = Xe(S);
      Mo(T, r), b(x, S);
    }, k = (x) => {
      var S = Pv(), T = f(S);
      N(() => L(T, a())), b(x, S);
    };
    K(v, (x) => {
      r() ? x(w) : x(k, -1);
    });
  }
  var _ = h(p, 2), m = f(_);
  ai(m, {}), Rn(c, (x) => Pn?.(x)), Us(() => Ir(c, "clientHeight", o)), N(() => i = Ye(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), X("click", d, () => location.assign("/")), b(n, l), Ft();
}
Bt(["click"]);
const Ov = (n) => `lists-${n}`, Cv = "X-Keep", Lv = "X-Stay", vl = 1 / 0, To = (n) => n === vl ? "full" : String(n), yd = (n) => n === "full" ? vl : Number(n), Nv = (n) => n <= 384 ? 64 : n <= 768 ? 32 : n <= 1536 ? 12 : 4;
function Iv(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function Dv(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function jv({ photos: n, bytes: t, full: a }) {
  const r = Object.keys(t).map((o) => ({ edge: Number(o), bytes: t[o], photos: n })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: vl, bytes: a.bytes, photos: n.filter((o) => !s.has(o)) }];
}
function Fv(n) {
  let t = 0;
  return n.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: t += r })).slice(1);
}
const Ps = [768, 1536], xd = 0.9, mn = globalThis.document?.documentElement.dataset.hosted !== void 0, ls = globalThis.document?.documentElement.dataset.hosted === "out", Li = /* @__PURE__ */ new Set();
function Bv(n = []) {
  for (const t of n) Li.add(t);
}
const Ni = (n, t) => `/${n}/${t}.webp${Li.has(t) ? "?hidden" : ""}`, Es = (n, t = mn) => t ? `/p/384/${n}` : Ni("t", n), vc = (n, t = mn) => t ? `/p/160/${n}` : Ni("t", n), ns = (n) => Ps.find((t) => n * xd <= t) ?? Ps[Ps.length - 1], Qo = (n, t = 1 / 0, a = mn) => a ? `/p/${ns(t)}/${n}` : Ni(ns(t) === Ps[0] ? "m" : "d", n), kd = Ps[Ps.length - 1], Hv = (n) => n * xd > kd, qv = (n, t = mn) => t ? `/p/full/${n}` : `/x/${n}.avif${Li.has(n) ? "?hidden" : ""}`;
function Uv(n) {
  const t = new URLSearchParams();
  for (const [r, s] of Object.entries(n))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) t.append(r, String(o));
      else
        t.set(r, String(s));
  const a = t.toString();
  return a ? "?" + a : "";
}
const ri = (n, t = {}) => n + Uv(t);
async function ia(n, t = {}) {
  const a = await fetch(ri(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Bv(r.hidden), r;
}
async function pa(n, t) {
  const a = await fetch(n, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(t)
  });
  if (a.status === 204) return null;
  a.status === 401 && location.replace("/login");
  const r = await a.json().catch(() => ({}));
  if (!a.ok)
    throw new Error(`${n} ${a.status}${r.error ? " (" + r.error + ")" : ""}`);
  return r;
}
function pc(n) {
  return n ? {
    column: n.column,
    op: n.op,
    value: Array.isArray(n.value) ? n.value.join(",") : n.value,
    decision: n.decision
  } : {};
}
const Yt = {
  // --- reads
  photos: (n) => ia("/api/photos", n),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => ia("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (n) => ia("/api/day", n),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (n, t) => ia("/api/triage/counts", { ...pc(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => ia("/api/triage/files"),
  screen: (n, t = {}) => ia("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => ia("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => ia("/api/triage/page", { ...pc(n), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => ia("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (n, t) => pa("/api/triage/rules/add", { ...n, at: t }),
  deleteRule: (n) => pa("/api/triage/rules/delete", { id: n }),
  moveRule: (n, t) => pa("/api/triage/rules/move", { id: n, at: t }),
  override: (n, t) => pa("/api/triage/override", { sha256: n, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => ia("/api/people"),
  faces: (n) => ia("/api/people/faces", n),
  name: (n) => pa("/api/people", n),
  // The grid's, on both sites: who is in these photographs, that somebody is in none of them, and never mind.
  whoIn: (n) => pa("/api/people/in", { photos: n }),
  notIn: (n, t) => pa("/api/people/photos", { action: "not", person: n, photos: t }),
  undoNotIn: (n) => pa("/api/people/photos", n),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (n) => ia("/api/out", n),
  hide: (n, t) => pa("/api/out", { photos: n, hidden: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (n) => pa("/api/stack", n),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (n, t) => pa("/api/take-out", { photos: n, out: t }),
  // The hosted site's: who else may see some of it, how many photographs some people are in, and a change.
  accounts: () => ia("/api/accounts"),
  accountPhotos: (n) => ia("/api/accounts/count", { person: n }),
  account: (n) => pa("/api/accounts", n),
  // The hosted site's. Its answer has the browser drop every picture it has. On a phone that keeps
  // some they stay, and `sw.js` locks them.
  /** @param {boolean} stay */
  signOut: async (n) => {
    if (!navigator.onLine) throw new TypeError("Failed to fetch");
    const t = document.documentElement;
    t.classList.add("leaving");
    try {
      const a = await fetch("/logout", { method: "POST", headers: n ? { [Lv]: "1" } : {} });
      if (!a.ok) throw new Error(`/logout ${a.status}`);
      location.replace("/login");
    } catch (a) {
      throw t.classList.remove("leaving"), a;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (n) => pa("/api/reveal", { id: n }),
  revealOrigin: (n) => pa("/api/reveal", { origin: n }),
  // Enqueue the snapshot-and-rebuild job. 202 is "started" and 409 is "already
  // running" or "this server may not"; all three carry the same status
  // document, so this returns the body rather than throwing and the popup reads
  // `state` and `error` off it. Anything else is a real failure and throws.
  rebuild: async () => {
    const n = await fetch("/api/triage/rebuild", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }), t = await n.json().catch(() => ({}));
    if (n.status !== 202 && n.status !== 409)
      throw new Error(`/api/triage/rebuild ${n.status}`);
    return t;
  },
  rebuildStatus: () => ia("/api/triage/rebuild")
};
function Wv() {
  let n = 0, t = 0;
  return async function(r) {
    const s = ++n, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Sd(n, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => n(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), n(...s);
  }, r;
}
const gc = ["B", "KB", "MB", "GB", "TB"];
function na(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < gc.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${gc[a]}`;
}
function ft(n) {
  return (Number(n) || 0).toLocaleString();
}
const Yv = "bdfghjkmnprstvwz", Kv = "aeiou", mc = 5;
function wc(n = (t) => crypto.getRandomValues(new Uint32Array(t))) {
  const t = (r) => Yv[r % 16] + Kv[Math.floor(r / 16) % 5], a = Array.from(n(mc * 2), t);
  return Array.from({ length: mc }, (r, s) => a[2 * s] + a[2 * s + 1]).join("-");
}
function Gv(n, t) {
  const a = t.filter((r) => n.includes(r.id)).map((r) => r.name);
  return a.length < 2 ? a[0] ?? "" : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`;
}
const Xv = (n, t) => `${n}
Password: ${t}`;
function _c({ message: n }, t) {
  return / 409 \(password\)/.test(n) ? "That password is already used here. Choose another one." : / 409 \(full\)/.test(n) ? "There is no room for more accounts. Remove one first." : / 400 \(password\)/.test(n) ? `A password has at least ${t} characters, and not the same few over and over.` : / 400 \(name\)/.test(n) ? "Give the account a name of up to 60 characters." : / 400 \(people\)/.test(n) ? "Somebody you chose is no longer named. Load the page again." : / 400 \(id\)/.test(n) ? "That account is no longer there. Load the page again." : / 503 /.test(n) ? "The site is busy. Try again in a moment." : `That did not work: ${n}`;
}
const bc = 40;
function Vv(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const $a = (n) => n.trim().split(/\s+/).join(" ");
function Jv(n, t, a, r) {
  return r.size ? { action: "name", name: $a(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: $a(n), grp: t.grp };
}
const Zv = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function Qv(n) {
  return Zv.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function yc(n, t) {
  return new Set(t.map((a) => a.id).filter((a) => n.has(a)));
}
function si(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var $v = /* @__PURE__ */ E('<button type="button"> <span class="svelte-1wjmhws"> </span></button>'), ep = /* @__PURE__ */ E(' <a target="_blank" rel="noopener" class="svelte-1wjmhws">Look through them</a>', 1), tp = /* @__PURE__ */ E('<p class="failed svelte-1wjmhws" role="alert"> </p>'), np = /* @__PURE__ */ E('<form autocomplete="off" class="svelte-1wjmhws"><label class="field svelte-1wjmhws"><span class="svelte-1wjmhws">Name</span> <input placeholder="Who it is for" maxlength="60" autocomplete="off" class="svelte-1wjmhws"/></label> <fieldset class="svelte-1wjmhws"><legend class="svelte-1wjmhws">Photos of</legend> <div class="people svelte-1wjmhws"></div> <label class="check svelte-1wjmhws"><input type="checkbox" class="svelte-1wjmhws"/> <span> <small class="svelte-1wjmhws">Some of these can be photos of somebody else.</small></span></label> <p aria-live="polite" class="svelte-1wjmhws"><!></p></fieldset> <label class="field svelte-1wjmhws"><span class="svelte-1wjmhws"> </span> <span class="with svelte-1wjmhws"><input class="mono svelte-1wjmhws" name="account-password" maxlength="1024" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="long"/> <button type="button" class="svelte-1wjmhws">Suggest</button></span></label> <p id="long"> </p> <!> <div class="row svelte-1wjmhws"><button class="go svelte-1wjmhws"> </button> <button type="button" class="svelte-1wjmhws">Cancel</button></div></form>');
function xc(n, t) {
  jt(t, !0);
  let a = se(t, "account", 3, null), r = se(t, "busy", 3, !1), s = se(t, "failed", 3, "");
  const o = a();
  let l = /* @__PURE__ */ V(qt(o?.name ?? "")), i = /* @__PURE__ */ V(qt(o?.people.filter((Z) => t.people.some((me) => me.id === Z)) ?? [])), c = /* @__PURE__ */ V(qt(o?.unsure ?? !1)), u = /* @__PURE__ */ V(qt(o ? "" : wc())), d = /* @__PURE__ */ V(
    null
    // how many photographs that is: `{sure, all}`
  );
  const p = /* @__PURE__ */ q(() => e(i).join(",")), v = /* @__PURE__ */ q(() => e(u) !== "" && e(u).length < t.shortest), w = /* @__PURE__ */ q(() => $a(e(l)) && e(i).length && !e(v) && (o || e(u))), k = (Z) => `${ft(Z)} ${Z === 1 ? "photo" : "photos"}`;
  zt(() => {
    const Z = e(p);
    if (g(d, null), !Z) return;
    let me = !0;
    return Yt.accountPhotos(Z).then(
      (ce) => me && g(d, ce),
      () => {
      }
      // the number is only not shown
    ), () => me = !1;
  });
  const _ = (Z) => g(
    i,
    e(i).includes(Z) ? e(i).filter((me) => me !== Z) : [...e(i), Z],
    !0
  );
  function m(Z) {
    Z.preventDefault(), !(!e(w) || r()) && t.onsave({
      ...o && { id: o.id },
      name: $a(e(l)),
      people: e(i),
      unsure: e(c),
      ...e(u) && { password: e(u) }
    });
  }
  var x = np(), S = f(x), T = h(f(S), 2);
  dl(T, !o);
  var R = h(S, 2), C = h(f(R), 2);
  xt(C, 21, () => t.people, (Z) => Z.id, (Z, me) => {
    const ce = /* @__PURE__ */ q(() => e(i).includes(e(me).id));
    var ge = $v();
    let Je;
    var tt = f(ge), He = h(tt), Ne = f(He);
    N(
      (Qe) => {
        ve(ge, "aria-pressed", e(ce)), Je = Ye(ge, 1, "svelte-1wjmhws", null, Je, { on: e(ce) }), L(tt, e(me).name), L(Ne, Qe);
      },
      [
        () => ft(e(c) ? e(me).all : e(me).sure)
      ]
    ), X("click", ge, () => _(e(me).id)), b(Z, ge);
  });
  var A = h(C, 2), z = f(A), j = h(z, 2), I = f(j), M = h(A, 2), D = f(M);
  {
    var H = (Z) => {
      var me = fn("Choose one or more people. A photo is shown if any of them is in it.");
      b(Z, me);
    }, G = (Z) => {
      var me = ep(), ce = Xe(me), ge = h(ce);
      N(
        (Je) => {
          L(ce, `They will see ${Je ?? ""}. `), ve(ge, "href", `/?person=${e(p) ?? ""}`);
        },
        [
          () => k(e(c) ? e(d).all : e(d).sure)
        ]
      ), b(Z, me);
    }, B = (Z) => {
      var me = fn(" ");
      b(Z, me);
    };
    K(D, (Z) => {
      e(i).length ? e(d) ? Z(G, 1) : Z(B, -1) : Z(H);
    });
  }
  var ae = h(R, 2), ie = f(ae), $ = f(ie), ee = h(ie, 2), de = f(ee), W = h(de, 2), Y = h(ae, 2);
  let te;
  var Q = f(Y), ye = h(Y, 2);
  {
    var xe = (Z) => {
      var me = tp(), ce = f(me);
      N(() => L(ce, s())), b(Z, me);
    };
    K(ye, (Z) => {
      s() && Z(xe);
    });
  }
  var ue = h(ye, 2), he = f(ue), ke = f(he), Ve = h(he, 2);
  N(
    (Z) => {
      L(I, `Include matches that are less sure${Z ?? ""} `), L($, o ? "New password" : "Password"), ve(de, "placeholder", o ? "Unchanged" : ""), te = Ye(Y, 1, "svelte-1wjmhws", null, te, { failed: e(v) }), L(Q, `At least ${t.shortest ?? ""} characters${o && e(u) ? ". It signs them out everywhere, until they use the new one" : ""}.`), he.disabled = !e(w) || r(), L(ke, r() ? "Saving…" : o ? "Save" : "Create account");
    },
    [
      () => e(d) && e(d).all > e(d).sure ? `, ${ft(e(d).all - e(d).sure)} more` : ""
    ]
  ), Ct("submit", x, m), ps(T, () => e(l), (Z) => g(l, Z)), rv(z, () => e(c), (Z) => g(c, Z)), ps(de, () => e(u), (Z) => g(u, Z)), X("click", W, () => g(u, wc(), !0)), X("click", Ve, function(...Z) {
    t.oncancel?.apply(this, Z);
  }), b(n, x), Ft();
}
Bt(["click"]);
var ap = /* @__PURE__ */ E('<p class="failed svelte-9lrgvc" role="alert"> </p>'), rp = /* @__PURE__ */ E('<section class="made svelte-9lrgvc" role="status"><h2 class="svelte-9lrgvc"> </h2> <p class="svelte-9lrgvc">Send them this. The password is not kept anywhere you can read it, so copy it before you leave this page.</p> <dl class="svelte-9lrgvc"><dt class="svelte-9lrgvc">Address</dt> <dd class="svelte-9lrgvc"> </dd> <dt class="svelte-9lrgvc">Password</dt> <dd class="mono svelte-9lrgvc"> </dd></dl> <div class="row svelte-9lrgvc"><button class="go svelte-9lrgvc"> </button> <button>Done</button></div> <p class="quiet svelte-9lrgvc">To try it yourself, use a private window. Signing in as them here removes the photos kept on this device.</p></section>'), sp = /* @__PURE__ */ E('<p class="svelte-9lrgvc">Loading…</p>'), op = /* @__PURE__ */ E('<h1 class="svelte-9lrgvc">Nobody has a name yet</h1> <p class="svelte-9lrgvc">Name the people in your photos on your computer, under People. They are here after the next backup.</p>', 1), lp = /* @__PURE__ */ E("<button>New account</button>"), ip = /* @__PURE__ */ E('<div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc"> </strong> <span class="svelte-9lrgvc"> </span></div> <button>Change</button> <button>Remove</button></div>'), cp = /* @__PURE__ */ E('<li class="svelte-9lrgvc"><!></li>'), up = /* @__PURE__ */ E('<li class="none svelte-9lrgvc">Only you, so far.</li>'), dp = /* @__PURE__ */ E('<header class="svelte-9lrgvc"><h1 class="svelte-9lrgvc">Who can see your photos</h1> <!></header> <p class="svelte-9lrgvc">Each account has its own password and shows only the photos of the people you choose. New photos of them appear automatically.</p> <!> <ul class="svelte-9lrgvc"></ul>', 1), fp = /* @__PURE__ */ E('<!> <main class="svelte-9lrgvc"><!> <!> <!></main>', 1);
function hp(n, t) {
  jt(t, !0);
  let a = /* @__PURE__ */ V(null), r = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(!1), o = /* @__PURE__ */ V(
    null
    // an account's id, or "new"
  ), l = /* @__PURE__ */ V(
    null
    // `{name, password}`, just now: it is not to be had again
  ), i = /* @__PURE__ */ V(!1);
  const c = (M) => `${ft(M)} ${M === 1 ? "photo" : "photos"}`, u = location.origin;
  bn(async () => {
    try {
      g(a, await Yt.accounts());
    } catch (M) {
      g(r, _c(M, 0), !0);
    }
  });
  async function d(M) {
    if (e(s)) return !1;
    g(s, !0), g(r, "");
    try {
      return g(a, await Yt.account(M)), !0;
    } catch (D) {
      return g(r, _c(D, e(a).shortest), !0), !1;
    } finally {
      g(s, !1);
    }
  }
  async function p(M) {
    await d({ action: "save", ...M }) && (g(o, null), g(i, !1), g(l, M.password ? { name: M.name, password: M.password } : null), scrollTo(0, 0));
  }
  function v(M) {
    g(r, ""), g(l, null), g(o, M, !0);
  }
  async function w(M) {
    confirm(`Remove ${M.name}? They are signed out and their password stops working.`) && (g(l, null), await d({ action: "remove", id: M.id }));
  }
  async function k() {
    try {
      await navigator.clipboard.writeText(Xv(u, e(l).password)), g(i, !0);
    } catch {
      g(r, "It could not be copied. Select the password and copy it yourself.");
    }
  }
  document.title = "Accounts";
  var _ = fp(), m = Xe(_);
  Eo(m, { title: "Accounts" });
  var x = h(m, 2), S = f(x);
  {
    var T = (M) => {
      var D = ap(), H = f(D);
      N(() => L(H, e(r))), b(M, D);
    };
    K(S, (M) => {
      e(r) && !e(o) && M(T);
    });
  }
  var R = h(S, 2);
  {
    var C = (M) => {
      var D = rp(), H = f(D), G = f(H), B = h(H, 4), ae = h(f(B), 2), ie = f(ae), $ = h(ae, 4), ee = f($), de = h(B, 2), W = f(de), Y = f(W), te = h(W, 2);
      N(() => {
        L(G, `${e(l).name ?? ""} can sign in now`), L(ie, u), L(ee, e(l).password), L(Y, e(i) ? "Copied" : "Copy both");
      }), X("click", W, k), X("click", te, () => g(l, null)), b(M, D);
    };
    K(R, (M) => {
      e(l) && M(C);
    });
  }
  var A = h(R, 2);
  {
    var z = (M) => {
      var D = ta(), H = Xe(D);
      {
        var G = (B) => {
          var ae = sp();
          b(B, ae);
        };
        K(H, (B) => {
          e(r) || B(G);
        });
      }
      b(M, D);
    }, j = (M) => {
      var D = op();
      b(M, D);
    }, I = (M) => {
      var D = dp(), H = Xe(D), G = h(f(H), 2);
      {
        var B = (ee) => {
          var de = lp();
          X("click", de, () => v("new")), b(ee, de);
        };
        K(G, (ee) => {
          e(o) !== "new" && ee(B);
        });
      }
      var ae = h(H, 4);
      {
        var ie = (ee) => {
          xc(ee, {
            get people() {
              return e(a).people;
            },
            get shortest() {
              return e(a).shortest;
            },
            get busy() {
              return e(s);
            },
            get failed() {
              return e(r);
            },
            onsave: p,
            oncancel: () => g(o, null)
          });
        };
        K(ae, (ee) => {
          e(o) === "new" && ee(ie);
        });
      }
      var $ = h(ae, 2);
      xt(
        $,
        21,
        () => e(a).accounts,
        (ee) => ee.id,
        (ee, de) => {
          var W = cp(), Y = f(W);
          {
            var te = (ye) => {
              xc(ye, {
                get account() {
                  return e(de);
                },
                get people() {
                  return e(a).people;
                },
                get shortest() {
                  return e(a).shortest;
                },
                get busy() {
                  return e(s);
                },
                get failed() {
                  return e(r);
                },
                onsave: p,
                oncancel: () => g(o, null)
              });
            }, Q = (ye) => {
              var xe = ip(), ue = f(xe), he = f(ue), ke = f(he), Ve = h(he, 2), Z = f(Ve), me = h(ue, 2), ce = h(me, 2);
              N(
                (ge, Je) => {
                  L(ke, e(de).name), L(Z, `${ge ?? ""} · ${Je ?? ""}`), me.disabled = e(s), ce.disabled = e(s);
                },
                [
                  () => Gv(e(de).people, e(a).people) || "Nobody who is still named",
                  () => c(e(de).photos)
                ]
              ), X("click", me, () => v(e(de).id)), X("click", ce, () => w(e(de))), b(ye, xe);
            };
            K(Y, (ye) => {
              e(o) === e(de).id ? ye(te) : ye(Q, -1);
            });
          }
          b(ee, W);
        },
        (ee) => {
          var de = ta(), W = Xe(de);
          {
            var Y = (te) => {
              var Q = up();
              b(te, Q);
            };
            K(W, (te) => {
              e(o) !== "new" && te(Y);
            });
          }
          b(ee, de);
        }
      ), b(M, D);
    };
    K(A, (M) => {
      e(a) === null ? M(z) : e(a).people.length ? M(I, -1) : M(j, 1);
    });
  }
  b(n, _), Ft();
}
Bt(["click"]);
const [vp, pp] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function mr(n, t = "long") {
  return (t === "long" ? vp : pp).format(pl(n));
}
const gp = new Intl.DateTimeFormat(void 0, { month: "long" }), Ii = new Intl.DateTimeFormat(void 0, { month: "short" }), mp = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Md = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function pl(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function wp(n) {
  return n ? { name: Ii.format(pl(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function _p(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = pl(n);
  return {
    month: Ii.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: Md.format(a)
  };
}
function bp(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = pl(n), s = n.slice(0, 4), o = mp.format(r), l = Md.format(r);
  return t && a >= 164 ? [[(a >= 202 ? gp : Ii).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Di = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Ed = "photos.days";
function yp() {
  const n = localStorage.getItem(Ed);
  return Di.some(({ value: t }) => t === n) ? n : "above";
}
function xp(n) {
  return localStorage.setItem(Ed, n), n;
}
async function cr(n, t) {
  let a;
  try {
    a = await fetch(`/api/import${n}`, t === void 0 ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(t)
    });
  } catch {
    throw new Error("The photo library is not answering. Is it still running?");
  }
  const r = await a.json().catch(() => ({}));
  if (!a.ok) throw new Error(r.error ?? `Something went wrong (${a.status}).`);
  return r;
}
const kc = 2e3, Ra = {
  status: () => cr(""),
  drives: () => cr("/drives"),
  shots: () => cr("/shots"),
  pick: () => cr("/pick", {}),
  scan: (n) => cr("/scan", n === void 0 ? {} : { source: n }),
  add: () => cr("/add", {}),
  stop: () => cr("/stop", {}),
  drop: () => cr("/drop", {}),
  choose: async (n, t) => {
    for (let a = 0; a < t.length; a += kc)
      await cr("/choose", { [n]: t.slice(a, a + kc) });
  }
}, oi = (n) => `/api/import/t/${n.s}.webp`, kp = (n) => `/api/import/p/${n.s}.webp`, Sp = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, $o = (n) => Sp[n.hint], Td = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", li = (n) => n ? mr(n) : "No reliable date";
function Mp(n) {
  if (n == null) return "";
  if (n < 60) return "less than a minute left";
  const t = Math.round(n / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function gl(n, t = 46) {
  if (n.length <= t) return n;
  const a = n.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= t; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const ii = (n, t, a = t + "s") => `${ft(n)} ${n === 1 ? t : a}`, ci = (n, t) => [n && ii(n, "photo"), t && ii(t, "video")].filter(Boolean).join(" and ");
var Ep = /* @__PURE__ */ E('<h2 class="svelte-6fjrsh"> </h2>'), Tp = /* @__PURE__ */ E("<section><!> <!></section>");
function ji(n, t) {
  let a = se(t, "title", 3, ""), r = se(t, "middle", 3, !1);
  var s = Tp();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Ep(), p = f(d);
      N(() => L(p, a())), b(u, d);
    };
    K(l, (u) => {
      a() && u(i);
    });
  }
  var c = h(l, 2);
  Mo(c, () => t.children), Rn(s, (u) => Pn?.(u)), N(() => o = Ye(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), b(n, s);
}
var Ap = /* @__PURE__ */ E('<span class="where svelte-7wjaef"> </span>'), Rp = /* @__PURE__ */ Zn('<path d="m15 25 6.5 6.5L34 18"></path>'), Pp = /* @__PURE__ */ Zn('<path d="M24 14v13M24 33.5v.1"></path>'), zp = /* @__PURE__ */ E(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Op = /* @__PURE__ */ E(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Cp = /* @__PURE__ */ E('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Lp = /* @__PURE__ */ E('<li class="dim svelte-7wjaef"> </li>'), Np = /* @__PURE__ */ E('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Ip = /* @__PURE__ */ E('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Dp = /* @__PURE__ */ E('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function jp(n, t) {
  jt(t, !0);
  const a = (i) => {
    var c = Ap(), u = f(c);
    N(
      (d) => {
        ve(c, "title", t.batch.source), L(u, d);
      },
      [() => gl(t.batch.source)]
    ), b(i, c);
  }, r = /* @__PURE__ */ q(() => t.batch.summary), s = /* @__PURE__ */ q(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ q(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ q(() => [
    [
      "Added",
      ci(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && na(e(r).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      e(r).discarded && ft(e(r).discarded)
    ],
    [
      "Already in the library",
      e(r).library && ft(e(r).library)
    ],
    [
      "Turned down before",
      e(r).turned_down && ft(e(r).turned_down)
    ],
    [
      "Repeats of another here",
      e(r).repeats && ft(e(r).repeats)
    ],
    [
      `Not photos or videos (${e(o)})`,
      e(s) && ft(e(s))
    ]
  ].filter((i) => i[1]));
  ji(n, {
    middle: !0,
    children: (i, c) => {
      var u = Dp(), d = Xe(u);
      let p;
      var v = h(f(d));
      {
        var w = (j) => {
          var I = Rp();
          b(j, I);
        }, k = (j) => {
          var I = Pp();
          b(j, I);
        };
        K(v, (j) => {
          e(r).complete ? j(w) : j(k, -1);
        });
      }
      var _ = h(d, 2);
      {
        var m = (j) => {
          var I = zp(), M = h(Xe(I), 2), D = h(f(M));
          a(D), b(j, I);
        }, x = (j) => {
          var I = Op(), M = h(Xe(I), 2), D = f(M);
          a(D), b(j, I);
        }, S = (j) => {
          var I = Np(), M = h(Xe(I), 2), D = f(M), H = h(D);
          a(H);
          var G = h(H), B = h(M, 2), ae = f(B);
          xt(ae, 17, () => e(r).problems, (ee) => ee.name + ee.why, (ee, de) => {
            var W = Cp(), Y = f(W), te = f(Y), Q = h(Y, 2), ye = f(Q);
            N(() => {
              L(te, e(de).name), L(ye, e(de).why);
            }), b(ee, W);
          });
          var ie = h(ae, 2);
          {
            var $ = (ee) => {
              var de = Lp(), W = f(de);
              N((Y) => L(W, `and ${Y ?? ""} more`), [
                () => ft(e(r).problem_count - e(r).problems.length)
              ]), b(ee, de);
            };
            K(ie, (ee) => {
              e(r).problem_count > e(r).problems.length && ee($);
            });
          }
          N(
            (ee) => {
              L(D, `${ee ?? ""} in `), L(G, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => ii(e(r).problem_count, "file")]
          ), b(j, I);
        };
        K(_, (j) => {
          e(r).complete ? j(m) : e(r).checked ? j(S, -1) : j(x, 1);
        });
      }
      var T = h(_, 2);
      xt(T, 21, () => e(l), ([j, I]) => j, (j, I) => {
        var M = /* @__PURE__ */ q(() => cs(e(I), 2));
        let D = () => e(M)[0], H = () => e(M)[1];
        var G = Ip(), B = f(G), ae = f(B), ie = h(B), $ = f(ie);
        N(() => {
          L(ae, D()), L($, H());
        }), b(j, G);
      });
      var R = h(T, 2), C = f(R), A = h(C, 2), z = f(A);
      N(() => {
        p = Ye(d, 0, "mark svelte-7wjaef", null, p, { bad: !e(r).complete }), L(z, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), X("click", C, function(...j) {
        t.onread?.apply(this, j);
      }), X("click", A, () => {
        t.onread(), location.assign("/");
      }), b(i, u);
    },
    $$slots: { default: !0 }
  }), Ft();
}
Bt(["click"]);
const ea = (
  /** @type {any} */
  globalThis.photosApp ?? null
), as = [];
ea && addEventListener("photosback", () => {
  const n = as.pop();
  ea.over(as.length), n?.();
});
function Fp(n) {
  const t = () => n();
  return as.push(t), ea.over(as.length), () => {
    const a = as.indexOf(t);
    a < 0 || (as.splice(a, 1), ea.over(as.length));
  };
}
function mo(n) {
  if (ea) return Fp(n);
  const { CloseWatcher: t } = (
    /** @type {any} */
    globalThis
  );
  if (!t || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new t();
  return a.onclose = n, () => a.destroy();
}
const Bp = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function ml(n) {
  const t = (
    /** @type {HTMLElement} */
    n.target
  ), a = (
    /** @type {HTMLElement} */
    n.currentTarget
  );
  if (t instanceof HTMLInputElement && n.key !== "ArrowDown") return;
  const s = t.closest("[data-col]") ?? a.querySelector("[data-col]");
  if (!s) return;
  const o = eo(s), l = o.indexOf(t);
  let i;
  if (n.key === "Home") i = o[0];
  else if (n.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Bp[n.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = eo(d)[eo(d).indexOf(t) + u];
    else if (d) {
      const p = eo(d);
      i = o[o.indexOf(u > 0 ? p[p.length - 1] : p[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const p = [...a.querySelectorAll("[data-col]")], v = p[p.indexOf(s) + u], w = v ? eo(v) : [];
      i = w.find((k) => k.dataset.current === "true") ?? w[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function eo(n) {
  return [...n.querySelectorAll("[data-item]:not(:disabled)")];
}
function el(n, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Fs(n, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var Hp = /* @__PURE__ */ E('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), qp = /* @__PURE__ */ E('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Fi(n, t) {
  jt(t, !0);
  let a = se(t, "items", 19, () => []), r = se(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ V(null), o = /* @__PURE__ */ V(0), l = /* @__PURE__ */ V(0);
  zt(() => {
    g(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), g(l, Math.max(8, Math.min(t.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), bn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  }), bn(() => mo(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var c = qp();
  Ct("pointerdown", _n, (d) => e(s) && !e(s).contains(d.target) && r()()), Ct("scroll", _n, () => r()()), Ct("blur", _n, () => r()()), Ct("keydown", _n, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  xt(c, 21, a, (d) => d.label, (d, p) => {
    var v = Hp(), w = f(v), k = f(w);
    N(() => L(k, e(p).label)), X("click", v, () => i(e(p))), b(d, v);
  }), Gn(c, (d) => g(s, d), () => e(s)), Rn(c, (d) => Pn?.(d)), N(() => u = Jt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), X("keydown", c, function(...d) {
    ml?.apply(this, d);
  }), X("contextmenu", c, (d) => d.preventDefault()), ka(1, c, () => el, () => ({ duration: 140 })), ka(2, c, () => el, () => ({ duration: 90 })), b(n, c), Ft();
}
Bt(["keydown", "contextmenu", "click"]);
var Up = /* @__PURE__ */ E('<button class="menu svelte-boz1c"> </button>'), Wp = /* @__PURE__ */ E('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Rl(n, t) {
  jt(t, !0);
  let a = se(t, "no", 3, "Keep reviewing"), r = se(t, "lasting", 3, !1), s = /* @__PURE__ */ V(void 0);
  zt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Wp(), l = f(o), i = f(l), c = f(i), u = h(i, 2);
  Mo(u, () => t.children);
  var d = h(u, 2), p = f(d);
  {
    var v = (m) => {
      var x = Up(), S = f(x);
      N(() => L(S, a())), X("click", x, function(...T) {
        t.onno?.apply(this, T);
      }), b(m, x);
    };
    K(p, (m) => {
      a() && m(v);
    });
  }
  var w = h(p, 2);
  let k;
  var _ = f(w);
  Rn(o, (m) => Pn?.(m)), Gn(o, (m) => g(s, m), () => e(s)), N(() => {
    ve(o, "aria-label", t.title), L(c, t.title), k = Ye(w, 1, "menu svelte-boz1c", null, k, { go: !r(), lasting: r() }), L(_, t.yes);
  }), Ct("cancel", o, (m) => {
    m.preventDefault(), t.onno();
  }), X("click", o, (m) => m.target === e(s) && t.onno()), X("keydown", o, (m) => m.stopPropagation()), X("click", w, function(...m) {
    t.onyes?.apply(this, m);
  }), b(n, o), Ft();
}
Bt(["click", "keydown"]);
const Zr = 236, Yp = 300, Ts = 6, Ho = 8, ui = 12, Kp = 42, Sc = 58, Ad = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
function Rd(n) {
  const t = /* @__PURE__ */ new Map();
  return n.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: Td(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Gp(n, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = Mc(a, s, r, t)), s = [];
  }, l = Rd(n);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((p) => p.index ?? []));
    a.push({ day: i, top: r, height: Sc, indices: u }), r += Sc;
    for (const d of c) {
      const p = { unit: d, items: d.items, first: !0, last: !0 };
      if (Qr([p], t) < Zr * 0.8) {
        o();
        const k = [[]];
        for (const m of d.items)
          Qr([{ unit: d, items: k.at(-1) }], t) <= Zr && k.push([]), k.at(-1).push(m);
        const _ = Qr([{ unit: d, items: k[0] }], t);
        k.forEach((m, x) => {
          const S = x === k.length - 1;
          r = Mc(a, [{ unit: d, items: m, first: !x, last: S }], r, t, _);
        });
        continue;
      }
      const v = Qr(s, t), w = Qr([...s, p], t);
      s.length && w < Zr && Zr / w > v / Zr && o(), s.push(p), Qr(s, t) <= Zr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const zs = (n) => n.unit.items.length > 1;
function Pd(n, t) {
  return zs(n) || zs(t) ? ui : Ts;
}
function Qr(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= Ts * (s.items.length - 1) + (zs(s) ? Ho * 2 : 0), o && (a -= Pd(n[o - 1], s));
    for (const l of s.items) r += Ad(l);
  }), r ? a / r : 1 / 0;
}
function Mc(n, t, a, r, s = 0) {
  const o = Qr(t, r), l = s ? Math.min(o, s) : o <= Yp ? o : Zr, i = Math.round(l), c = t.some(zs), { first: u, last: d } = t[0], p = c && u ? Kp : 0, v = d ? Ho : Ts;
  c && n.at(-1)?.panels?.length === 0 && (a += ui - Ts);
  const w = [], k = [];
  let _ = 0;
  t.forEach((x, S) => {
    S && (_ += Pd(t[S - 1], x));
    const T = Math.round(_);
    if (zs(x) && (_ += Ho), x.items.forEach((R, C) => {
      C && (_ += Ts);
      const A = Math.round(_);
      _ += Ad(R) * l, w.push({ index: R.index, twin: R.twin, x: A, y: p, w: Math.round(_) - A, h: i });
    }), zs(x)) {
      _ += Ho;
      const { g: R, size: C } = x.unit, A = s ? r : Math.round(_) - T;
      k.push({ g: R, size: C, x: T, w: A, h: p + i + v, label: u, last: d });
    }
  });
  const m = p + i + (c ? v : 0);
  return n.push({ top: a, height: m, tiles: w, panels: k }), a + m + (c ? d ? ui : 0 : Ts);
}
function Xp(n, t, a) {
  const r = n.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = r.findIndex((c) => c.some((u) => u.index === t));
  if (s < 0) return r[0]?.[0].index ?? null;
  if (a === "ArrowLeft" || a === "ArrowRight") {
    const c = r.flat(), u = c.findIndex((d) => d.index === t) + (a === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? t;
  }
  const o = r[s + (a === "ArrowDown" ? 1 : -1)];
  if (!o) return t;
  const l = r[s].find((c) => c.index === t), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function Vp(n, t, a) {
  let r = t;
  for (; n[r]?.g === n[t].g; ) r += a;
  if (!n[r]) return t;
  for (; a < 0 && n[r - 1]?.g === n[r].g; ) r -= 1;
  return r;
}
function Pl(n) {
  return n.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const qo = {
  all: { label: "All", has: (n) => !n.old },
  alike: { label: "Look-alikes", has: (n, t) => !n.old && (t.get(n.g).length > 1 || n.twin) },
  check: { label: "Worth a check", has: (n) => !n.old && n.hint },
  discarded: { label: "Discarded", has: (n, t, a) => !n.old && !a[n.s] },
  old: { label: "Turned down before", has: (n) => n.old }
};
function zd(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const Jp = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Ec(n, t, a, r = zd(t)) {
  const s = t.filter((l) => qo[n].has(l, r, a)), o = Rd(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Zp(n) {
  try {
    const t = atob(n), a = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Bi(n) {
  try {
    const t = Uint8Array.from(atob(n), (H) => H.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, p = r >> 15, v = Math.max(3, p ? c ? 5 : 7 : r & 7), w = Math.max(3, p ? r & 7 : c ? 5 : 7);
    let k = c ? 6 : 5, _ = 0;
    const m = (H, G, B) => {
      const ae = [];
      for (let ie = 0; ie < G; ie++)
        for (let $ = ie ? 0 : 1; $ * G < H * (G - ie); $++) {
          const ee = t[k + (_ >> 1)] >> ((_++ & 1) << 2) & 15;
          ae.push((ee / 7.5 - 1) * B);
        }
      return ae;
    }, x = m(v, w, i), S = m(3, 3, u * 1.25), T = m(3, 3, d * 1.25), R = v / w, C = Math.max(1, Math.round(R > 1 ? 32 : 32 * R)), A = Math.max(1, Math.round(R > 1 ? 32 / R : 32)), z = document.createElement("canvas");
    z.width = C, z.height = A;
    const j = z.getContext("2d", { willReadFrequently: !0 }), I = j.createImageData(C, A), M = [], D = [];
    for (let H = 0, G = 0; H < A; H++)
      for (let B = 0; B < C; B++, G += 4) {
        let ae = s, ie = o, $ = l;
        for (let Y = 0; Y < v; Y++) M[Y] = Math.cos(Math.PI / C * (B + 0.5) * Y);
        for (let Y = 0; Y < w; Y++) D[Y] = Math.cos(Math.PI / A * (H + 0.5) * Y);
        for (let Y = 0, te = 0; Y < w; Y++)
          for (let Q = Y ? 0 : 1; Q * w < v * (w - Y); Q++, te++)
            ae += x[te] * M[Q] * D[Y] * 2;
        for (let Y = 0, te = 0; Y < 3; Y++)
          for (let Q = Y ? 0 : 1; Q < 3 - Y; Q++, te++) {
            const ye = M[Q] * D[Y] * 2;
            ie += S[te] * ye, $ += T[te] * ye;
          }
        const ee = ae - 2 / 3 * ie, de = (3 * ae - ee + $) / 2, W = de - $;
        I.data[G] = Math.max(0, Math.min(255, Math.round(255 * de))), I.data[G + 1] = Math.max(0, Math.min(255, Math.round(255 * W))), I.data[G + 2] = Math.max(0, Math.min(255, Math.round(255 * ee))), I.data[G + 3] = 255;
      }
    return j.putImageData(I, 0, 0), z.toDataURL();
  } catch {
    return null;
  }
}
var Qp = /* @__PURE__ */ E("<span> </span>"), $p = /* @__PURE__ */ E('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), eg = /* @__PURE__ */ E('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function tg(n, t) {
  jt(t, !0);
  const a = /* @__PURE__ */ q(() => [
    t.best && "Best",
    $o(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = eg();
  let s, o;
  var l = f(r), i = f(l), c = h(l, 2);
  xt(c, 20, () => e(a), (w) => w, (w, k) => {
    var _ = Qp();
    let m;
    var x = f(_);
    N(
      (S) => {
        m = Ye(_, 1, "svelte-1q5l86f", null, m, S), L(x, k);
      },
      [
        () => ({ best: k === "Best", hint: k === $o(t.shot) })
      ]
    ), b(w, _);
  });
  var u = h(c, 2), d = f(u);
  {
    var p = (w) => {
      var k = fn("Discard");
      b(w, k);
    }, v = (w) => {
      var k = $p(), _ = Xe(k), m = f(_);
      N(() => L(m, t.shot.old ? "Turned down before" : "Discarded")), b(w, k);
    };
    K(d, (w) => {
      t.kept ? w(p) : w(v, -1);
    });
  }
  N(
    (w, k) => {
      s = Ye(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ve(r, "data-shot", t.shot.s), ve(r, "data-at", t.box.index), o = Jt(r, "", o, w), ve(l, "aria-label", t.shot.files[0]), ve(i, "src", k), ve(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Bi(t.shot.th)})` : null
      }),
      () => oi(t.shot)
    ]
  ), X("contextmenu", r, function(...w) {
    t.onmenu?.apply(this, w);
  }), X("click", l, function(...w) {
    t.onopen?.apply(this, w);
  }), X("click", u, function(...w) {
    t.onflip?.apply(this, w);
  }), b(n, r), Ft();
}
Bt(["contextmenu", "click"]);
var ng = /* @__PURE__ */ E('<span class="hint svelte-nogjv9"> </span>'), ag = /* @__PURE__ */ E('<img alt="" decoding="sync" draggable="false"/>'), rg = /* @__PURE__ */ E('<figcaption class="svelte-nogjv9">New</figcaption>'), sg = /* @__PURE__ */ E('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), og = /* @__PURE__ */ E('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), lg = /* @__PURE__ */ E('<span class="best svelte-nogjv9">Best</span> ', 1), ig = /* @__PURE__ */ E('<span class="which svelte-nogjv9"><!> alike</span>'), cg = /* @__PURE__ */ E('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), ug = /* @__PURE__ */ E('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function dg(n, t) {
  jt(t, !0);
  const a = 15, r = /* @__PURE__ */ q(() => t.members[t.index]), s = /* @__PURE__ */ q(() => e(r).twin ?? t.group.find((ce) => ce.twin)?.twin), o = /* @__PURE__ */ q(() => {
    const ce = t.members.findIndex((He) => He.g === e(r).g), ge = t.members.filter((He) => He.g === e(r).g).length, Je = ge > a ? t.index : ce + Math.floor((ge - 1) / 2), tt = Math.max(0, Math.min(Je - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(tt, tt + a).map((He, Ne) => ({ item: He, at: tt + Ne }));
  }), l = /* @__PURE__ */ q(() => t.members.map((ce, ge) => ({ item: ce, at: ge })).filter(({ item: ce, at: ge }) => Math.abs(ge - t.index) < 2 || ce.g === e(r).g && Math.abs(ge - t.index) < 12));
  let i = /* @__PURE__ */ V(0), c = /* @__PURE__ */ V(0);
  function u(ce) {
    if (!ce.w || !ce.h) return { w: e(i), h: e(c) };
    const ge = Math.min(e(i) / ce.w, e(c) / ce.h);
    return { w: Math.round(ce.w * ge), h: Math.round(ce.h * ge) };
  }
  let d = /* @__PURE__ */ V(null);
  zt(() => {
    e(d).showModal(), e(d).focus();
  });
  let p = /* @__PURE__ */ V(null);
  zt(() => {
    t.index, e(p)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = ug(), w = f(v), k = f(w), _ = f(k), m = h(k, 2), x = f(m), S = h(m, 2);
  {
    var T = (ce) => {
      var ge = ng(), Je = f(ge);
      N((tt) => L(Je, tt), [() => $o(e(r))]), b(ce, ge);
    }, R = /* @__PURE__ */ q(() => $o(e(r)));
    K(S, (ce) => {
      e(R) && ce(T);
    });
  }
  var C = h(S, 4), A = f(C), z = h(C, 2);
  Rn(z, (ce) => Pn?.(ce));
  var j = h(w, 2), I = f(j);
  Rn(I, (ce) => Pn?.(ce));
  var M = h(I, 2);
  let D;
  var H = f(M);
  xt(H, 21, () => e(l), ({ item: ce, at: ge }) => ce.s, (ce, ge) => {
    let Je = () => e(ge).item, tt = () => e(ge).at;
    const He = /* @__PURE__ */ q(() => u(Je()));
    var Ne = ag();
    let Qe, Te;
    N(
      (Ke, lt) => {
        ve(Ne, "src", Ke), Qe = Ye(Ne, 1, "svelte-nogjv9", null, Qe, { now: tt() === t.index }), Te = Jt(Ne, "", Te, lt);
      },
      [
        () => kp(Je()),
        () => ({
          width: `${e(He).w ?? ""}px`,
          height: `${e(He).h ?? ""}px`,
          "background-image": `url(${oi(Je()) ?? ""})`
        })
      ]
    ), b(ce, Ne);
  });
  var G = h(H, 2);
  {
    var B = (ce) => {
      var ge = rg();
      b(ce, ge);
    };
    K(G, (ce) => {
      e(s) && ce(B);
    });
  }
  var ae = h(M, 2);
  {
    var ie = (ce) => {
      const ge = /* @__PURE__ */ q(() => u(e(s)));
      var Je = sg(), tt = f(Je), He = f(tt);
      let Ne;
      var Qe = h(tt, 2), Te = f(Qe);
      N(
        (Ke) => {
          ve(He, "src", `/d/${e(s).s ?? ""}.webp?now`), Ne = Jt(He, "", Ne, {
            width: `${e(ge).w ?? ""}px`,
            height: `${e(ge).h ?? ""}px`
          }), L(Te, `Already in your library${Ke ?? ""}`);
        },
        [
          () => e(s).t ? `, ${li(e(s).t.slice(0, 10))}` : ""
        ]
      ), b(ce, Je);
    };
    K(ae, (ce) => {
      e(s) && ce(ie);
    });
  }
  var $ = h(ae, 2);
  Rn($, (ce) => Pn?.(ce));
  var ee = h(j, 2), de = f(ee);
  xt(de, 21, () => e(o), ({ item: ce, at: ge }) => ce.s, (ce, ge) => {
    let Je = () => e(ge).item, tt = () => e(ge).at;
    var He = og();
    let Ne;
    var Qe = f(He);
    N(
      (Te) => {
        Ne = Ye(He, 1, "small svelte-nogjv9", null, Ne, {
          now: tt() === t.index,
          out: !t.kept[Je().s],
          linked: tt() > 0 && t.members[tt() - 1].g === Je().g
        }), ve(He, "aria-label", Je().files[0]), ve(Qe, "src", Te);
      },
      [() => oi(Je())]
    ), X("click", He, () => t.ongo(tt() - t.index)), b(ce, He);
  }), Gn(de, (ce) => g(p, ce), () => e(p));
  var W = h(de, 2), Y = f(W);
  {
    var te = (ce) => {
      var ge = ig(), Je = f(ge);
      {
        var tt = (Ne) => {
          var Qe = lg(), Te = h(Xe(Qe));
          N(() => L(Te, ` of ${t.group.length ?? ""}`)), b(Ne, Qe);
        }, He = (Ne) => {
          var Qe = fn();
          N((Te) => L(Qe, `${Te ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), b(Ne, Qe);
        };
        K(Je, (Ne) => {
          t.best ? Ne(tt) : Ne(He, -1);
        });
      }
      b(ce, ge);
    };
    K(Y, (ce) => {
      t.group.length > 1 && ce(te);
    });
  }
  var Q = h(Y, 2);
  let ye;
  var xe = f(Q), ue = h(Q, 2), he = f(ue), ke = h(he), Ve = f(ke), Z = h(ue, 2);
  {
    var me = (ce) => {
      var ge = cg();
      X("click", ge, function(...Je) {
        t.onbest?.apply(this, Je);
      }), b(ce, ge);
    };
    K(Z, (ce) => {
      t.group.length > 1 && ce(me);
    });
  }
  Rn(W, (ce) => Pn?.(ce)), Gn(v, (ce) => g(d, ce), () => e(d)), N(
    (ce, ge, Je, tt) => {
      ve(v, "aria-label", e(r).files[0]), L(_, ce), L(x, `${ge ?? ""}${Je ?? ""} · ${tt ?? ""}`), L(A, `${t.index + 1} of ${t.members.length ?? ""}`), I.disabled = t.index === 0, D = Ye(M, 1, "svelte-nogjv9", null, D, { out: !t.kept[e(r).s] }), $.disabled = t.index === t.members.length - 1, ye = Ye(Q, 1, "state svelte-nogjv9", null, ye, { gone: !t.kept[e(r).s] }), L(xe, t.kept[e(r).s] ? "Keeping" : "Discarded"), L(he, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), L(Ve, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => li(Td(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => na(e(r).bytes)
    ]
  ), Ct("cancel", v, (ce) => {
    ce.preventDefault(), t.onclose();
  }), Ct("wheel", v, (ce) => ce.preventDefault()), X("click", z, function(...ce) {
    t.onclose?.apply(this, ce);
  }), X("click", I, () => t.ongo(-1)), Ir(H, "clientWidth", (ce) => g(i, ce)), Ir(H, "clientHeight", (ce) => g(c, ce)), X("click", $, () => t.ongo(1)), X("click", ue, function(...ce) {
    t.onflip?.apply(this, ce);
  }), b(n, v), Ft();
}
Bt(["click"]);
var fg = /* @__PURE__ */ E('<button> <span class="size svelte-1bn1j5r"> </span></button>'), hg = /* @__PURE__ */ E('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), vg = /* @__PURE__ */ E('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), pg = /* @__PURE__ */ E("<div><!></div>"), gg = /* @__PURE__ */ E('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), mg = /* @__PURE__ */ E('<div class="row svelte-1bn1j5r"><!> <!></div>'), wg = /* @__PURE__ */ E('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), _g = /* @__PURE__ */ E('<p class="empty svelte-1bn1j5r"> </p>'), bg = /* @__PURE__ */ E('<p class="error svelte-1bn1j5r" role="alert"> </p>'), yg = /* @__PURE__ */ E('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Tc = /* @__PURE__ */ E("<li> </li>"), xg = /* @__PURE__ */ E('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), kg = /* @__PURE__ */ E("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Sg = /* @__PURE__ */ E('<kbd class="svelte-1bn1j5r"> </kbd>'), Mg = /* @__PURE__ */ E('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Eg = /* @__PURE__ */ E('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Tg = /* @__PURE__ */ E('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Ag(n, t) {
  jt(t, !0);
  let a = se(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ V([]), o = /* @__PURE__ */ V(qt({})), l = /* @__PURE__ */ V(!1), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V("all"), u = /* @__PURE__ */ V([]), d = /* @__PURE__ */ V(
    0
    // what a key acts on
  ), p = /* @__PURE__ */ V(
    !1
    // drawn round it once a key has been used
  ), v = !1, w = /* @__PURE__ */ V(!1), k = /* @__PURE__ */ V(
    ""
    // "add", "cancel" or "keys"
  ), _ = /* @__PURE__ */ V([]), m = /* @__PURE__ */ V(
    null
    // `{x, y, shot}` under a right click
  ), x = /* @__PURE__ */ V(0), S = /* @__PURE__ */ V(0), T = /* @__PURE__ */ V(800), R = /* @__PURE__ */ V(56);
  const C = /* @__PURE__ */ q(() => zd(e(s))), A = /* @__PURE__ */ q(() => new Set([...e(C).values()].filter((le) => le.length > 1).map((le) => Pl(le).s))), z = /* @__PURE__ */ q(() => Gp(e(u), e(x))), j = /* @__PURE__ */ q(() => e(z).rows.filter((le) => le.top + le.height > e(S) - r && le.top < e(S) + e(T) + r)), I = /* @__PURE__ */ q(() => {
    const le = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const ne of e(s))
      e(o)[ne.s] ? (le.keeping += 1, le.bytes += ne.bytes, ne.k === "video" && (le.videos += 1)) : ne.old || (le.discarding += 1);
    return le;
  }), M = /* @__PURE__ */ q(() => ci(e(I).keeping - e(I).videos, e(I).videos)), D = /* @__PURE__ */ q(() => Object.keys(qo).map((le) => [
    le,
    e(s).reduce((ne, Ae) => ne + (qo[le].has(Ae, e(C), e(o)) ? 1 : 0), 0)
  ]));
  async function H() {
    try {
      g(s, Jp((await Ra.shots()).shots)), g(o, Object.fromEntries(e(s).map((le) => [le.s, le.keep])), !0), e(l) ? g(u, Ec(e(c), e(s), e(o))) : await ie(B.view ?? e(c)), g(l, !0);
    } catch (le) {
      g(i, le.message, !0);
    }
  }
  const G = "photos.import.places";
  let B = {};
  const ae = () => {
    e(l) && (B = {
      ...B,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(G, JSON.stringify(B)));
  };
  bn(() => {
    const le = JSON.parse(sessionStorage.getItem(G) ?? "{}");
    le.of === t.batch.created_at && (B = le), H();
  });
  async function ie(le) {
    ae();
    const ne = le === e(c) && e(l) ? 0 : B[le] ?? 0;
    g(c, le, !0), g(u, Ec(le, e(s), e(o), e(C))), g(d, 0), g(p, v = !1, !0), await Nr(), scrollTo(0, ne);
  }
  let $ = Promise.resolve();
  function ee(le) {
    for (const [ne, Ae] of le) e(o)[ne] = Ae;
    $ = $.then(async () => {
      try {
        for (const ne of [!0, !1]) {
          const Ae = le.filter((De) => De[1] === ne).map((De) => De[0]);
          Ae.length && await Ra.choose(ne ? "keep" : "discard", Ae);
        }
        g(i, "");
      } catch (ne) {
        await H(), g(i, `That was not saved. ${ne.message}`);
      }
    });
  }
  function de(le) {
    const ne = le.filter(([Ae, De]) => e(o)[Ae.s] !== De).map(([Ae, De]) => [Ae.s, De]);
    return ne.length ? (g(_, [
      ...e(_),
      ne.map(([Ae, De]) => [Ae, !De])
    ]), ee(ne), !0) : !1;
  }
  function W() {
    const le = e(_).at(-1);
    if (!le) return;
    g(_, e(_).slice(0, -1)), ee(le);
    const ne = e(u).findIndex((Ae) => Ae.s === le[0][0]);
    ne >= 0 && xe(ne);
  }
  const Y = (le, ne) => de(e(C).get(le).map((Ae) => [Ae, ne]));
  function te(le) {
    const ne = Pl(e(C).get(le));
    de(e(C).get(le).map((Ae) => [Ae, Ae === ne])), e(w) && e(u).includes(ne) && xe(e(u).indexOf(ne));
  }
  function Q(le) {
    g(d, le, !0), v = g(w, !0);
  }
  function ye(le) {
    const ne = [
      { label: "Open", run: () => Q(e(u).indexOf(le)) },
      {
        label: e(o)[le.s] ? "Discard" : "Keep",
        run: () => de([[le, !e(o)[le.s]]])
      }
    ];
    return e(C).get(le.g).length < 2 ? ne : [
      ...ne,
      {
        label: "Keep only the best alike",
        run: () => te(le.g)
      },
      { label: "Keep all alike", run: () => Y(le.g, !0) },
      { label: "Discard all alike", run: () => Y(le.g, !1) }
    ];
  }
  async function xe(le) {
    g(d, Math.min(Math.max(le, 0), e(u).length - 1), !0), g(p, v = !0, !0), e(
      w
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Nr();
    const ne = ue(e(d));
    if (!ne) return;
    const Ae = e(R) + 30;
    ne.top < scrollY ? scrollTo({ top: ne.top - 12 }) : ne.top + ne.height + Ae > scrollY + innerHeight - 90 && scrollTo({ top: ne.top + ne.height + Ae - innerHeight + 90 });
  }
  const ue = (le) => e(z).rows.find((ne) => ne.tiles?.some((Ae) => Ae.index === le));
  function he() {
    const le = ue(e(d)), ne = le && le.top + e(R) + 30 - scrollY;
    return v && le && ne + le.height > e(R) && ne < innerHeight;
  }
  function ke(le) {
    if (!le.movementX && !le.movementY) return;
    const ne = le.target.closest("[data-shot]");
    ne && (g(d, Number(ne.dataset.at), !0), v = !0, g(p, !1));
  }
  function Ve(le) {
    if (e(k) || e(m) || !e(u).length || le.altKey || le.metaKey) return;
    const ne = le.key.length === 1 ? le.key.toLowerCase() : le.key, Ae = e(u)[e(d)];
    if (le.ctrlKey) {
      if (ne !== "z") return;
      W();
    } else if (ne === "Escape") g(w, !1);
    else if (ne === "?") g(k, "keys");
    else if (ne === "u") W();
    else {
      if ((ne === "Enter" || ne === " ") && le.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (Z.has(ne)) {
        if (!e(w) && !he()) xe(ce());
        else if (e(w) && (ne === "ArrowUp" || ne === "ArrowDown"))
          xe(Vp(e(u), e(d), ne === "ArrowDown" ? 1 : -1));
        else if (ne.startsWith("Arrow")) xe(Xp(e(z).rows, e(d), ne));
        else if (ne === "Enter" || ne === " ")
          g(w, !e(w)), g(p, !0);
        else if (ne === "a") Y(Ae.g, !0);
        else if (ne === "b") te(Ae.g);
        else if (ne === "k") de([[Ae, !0]]);
        else if ((ne === "x" || ne === "Delete") && le.shiftKey) Y(Ae.g, !1);
        else if (ne === "x" || ne === "Delete") {
          const De = e(o)[Ae.s];
          de([[Ae, !De]]), De && e(w) && xe(e(d) + 1);
        }
      } else return;
    }
    !e(w) && !le.ctrlKey && ne.length === 1 && g(p, v, !0), le.preventDefault();
  }
  const Z = /* @__PURE__ */ new Set([
    "ArrowUp",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "Enter",
    " ",
    "a",
    "b",
    "k",
    "x",
    "Delete"
  ]);
  function me(le) {
    const ne = le.filter((Ae) => e(u)[Ae].k === "video").length;
    return ci(le.length - ne, ne);
  }
  function ce() {
    return e(z).rows.find((ne) => ne.tiles?.some((Ae) => Ae.index !== void 0) && ne.top >= scrollY)?.tiles.find((ne) => ne.index !== void 0).index ?? 0;
  }
  function ge(le) {
    const ne = e(C).get(le.g), Ae = ne.filter((it) => e(o)[it.s]), De = le.size < ne.length ? `${le.size} of ${ne.length} alike` : `${ne.length} alike`;
    return {
      several: ne.length > 1,
      says: ne.length > 1 ? De : "Like one you have",
      twin: ne.length > 1 && ne.some((it) => it.twin) ? "and like one you have" : "",
      keeping: Ae.length < ne.length ? `keeping ${Ae.length ? ft(Ae.length) : "none"}` : "",
      best: Ae.length === 1 && Ae[0] === Pl(ne),
      all: Ae.length === ne.length,
      none: !Ae.length
    };
  }
  var Je = Tg();
  Ct("keydown", _n, Ve), Ct("pagehide", _n, ae);
  var tt = Xe(Je);
  Eo(tt, {
    wide: !0,
    get height() {
      return e(R);
    },
    set height(le) {
      g(R, le, !0);
    },
    children: (le, ne) => {
      var Ae = ta(), De = Xe(Ae);
      xt(De, 17, () => e(D), ([it, bt]) => it, (it, bt) => {
        var Fe = /* @__PURE__ */ q(() => cs(e(bt), 2));
        let Oe = () => e(Fe)[0], ct = () => e(Fe)[1];
        var vt = ta(), kt = Xe(vt);
        {
          var pt = (J) => {
            var be = fg();
            let Be;
            var et = f(be), gt = h(et), mt = f(gt);
            N(
              (ut) => {
                Be = Ye(be, 1, "menu", null, Be, { on: e(c) === Oe() }), ve(be, "aria-pressed", e(c) === Oe()), L(et, `${qo[Oe()].label ?? ""} `), L(mt, ut);
              },
              [() => ft(ct())]
            ), X("click", be, () => ie(Oe())), b(J, be);
          };
          K(kt, (J) => {
            (ct() || Oe() === "all" || Oe() === e(c)) && J(pt);
          });
        }
        b(it, vt);
      }), b(le, Ae);
    },
    $$slots: { default: !0 }
  });
  var He = h(tt, 2);
  let Ne;
  var Qe = f(He);
  let Te;
  xt(Qe, 21, () => e(j), (le) => le.top, (le, ne) => {
    var Ae = ta(), De = Xe(Ae);
    {
      var it = (Fe) => {
        var Oe = mg();
        let ct;
        var vt = f(Oe);
        xt(vt, 17, () => e(ne).panels, (pt) => pt.x, (pt, J) => {
          var be = pg();
          let Be, et;
          var gt = f(be);
          {
            var mt = (ut) => {
              const At = /* @__PURE__ */ q(() => ge(e(J)));
              var Ce = vg(), ht = Xe(Ce), It = f(ht), Pt = f(It), yt = h(It, 2);
              {
                var Xt = (Le) => {
                  var Ge = fn();
                  N(($e) => L(Ge, $e), [
                    () => [e(At).twin, e(At).keeping].filter(Boolean).join(", ")
                  ]), b(Le, Ge);
                };
                K(yt, (Le) => {
                  e(J).w > 480 && Le(Xt);
                });
              }
              var Se = h(ht, 2);
              {
                var Ee = (Le) => {
                  var Ge = hg(), $e = Xe(Ge), rt = h($e, 2), ot = h(rt, 2);
                  N(() => {
                    $e.disabled = e(At).best, rt.disabled = e(At).all, ot.disabled = e(At).none;
                  }), X("click", $e, () => te(e(J).g)), X("click", rt, () => Y(e(J).g, !0)), X("click", ot, () => Y(e(J).g, !1)), b(Le, Ge);
                };
                K(Se, (Le) => {
                  e(At).several && Le(Ee);
                });
              }
              N(() => L(Pt, e(At).says)), b(ut, Ce);
            };
            K(gt, (ut) => {
              e(J).label && ut(mt);
            });
          }
          N(() => {
            Be = Ye(be, 1, "panel svelte-1bn1j5r", null, Be, { first: e(J).label, last: e(J).last }), et = Jt(be, "", et, {
              left: `${e(J).x ?? ""}px`,
              width: `${e(J).w ?? ""}px`,
              height: `${e(J).h ?? ""}px`
            });
          }), b(pt, be);
        });
        var kt = h(vt, 2);
        xt(kt, 17, () => e(ne).tiles, (pt) => pt.twin ? `twin ${pt.x}` : e(u)[pt.index].s, (pt, J) => {
          var be = ta(), Be = Xe(be);
          {
            var et = (mt) => {
              var ut = gg();
              let At;
              var Ce = f(ut);
              N(() => {
                At = Jt(ut, "", At, {
                  left: `${e(J).x ?? ""}px`,
                  top: `${e(J).y ?? ""}px`,
                  width: `${e(J).w ?? ""}px`,
                  height: `${e(J).h ?? ""}px`
                }), ve(Ce, "src", `/t/${e(J).twin.s ?? ""}.webp?now`);
              }), b(mt, ut);
            }, gt = (mt) => {
              const ut = /* @__PURE__ */ q(() => e(u)[e(J).index]);
              {
                let At = /* @__PURE__ */ q(() => e(A).has(e(ut).s)), Ce = /* @__PURE__ */ q(() => e(p) && e(d) === e(J).index);
                tg(mt, {
                  get shot() {
                    return e(ut);
                  },
                  get box() {
                    return e(J);
                  },
                  get kept() {
                    return e(o)[e(ut).s];
                  },
                  get best() {
                    return e(At);
                  },
                  get focused() {
                    return e(Ce);
                  },
                  onopen: () => Q(e(J).index),
                  onflip: () => de([[e(ut), !e(o)[e(ut).s]]]),
                  onmenu: (ht) => {
                    ht.preventDefault(), g(d, e(J).index, !0), g(m, { x: ht.clientX, y: ht.clientY, shot: e(ut) });
                  }
                });
              }
            };
            K(Be, (mt) => {
              e(J).twin ? mt(et) : mt(gt, -1);
            });
          }
          b(pt, be);
        }), N(() => ct = Jt(Oe, "", ct, {
          top: `${e(ne).top ?? ""}px`,
          height: `${e(ne).height ?? ""}px`
        })), b(Fe, Oe);
      }, bt = (Fe) => {
        var Oe = wg();
        let ct;
        var vt = f(Oe), kt = h(vt), pt = f(kt);
        N(
          (J, be) => {
            ct = Jt(Oe, "", ct, { top: `${e(ne).top ?? ""}px` }), L(vt, `${J ?? ""} `), L(pt, be);
          },
          [
            () => li(e(ne).day),
            () => me(e(ne).indices)
          ]
        ), b(Fe, Oe);
      };
      K(De, (Fe) => {
        e(ne).tiles ? Fe(it) : Fe(bt, -1);
      });
    }
    b(le, Ae);
  });
  var Ke = h(Qe, 2);
  {
    var lt = (le) => {
      var ne = _g(), Ae = f(ne);
      N(() => L(Ae, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), b(le, ne);
    };
    K(Ke, (le) => {
      e(l) && !e(u).length && le(lt);
    });
  }
  var _t = h(He, 2);
  {
    var Ie = (le) => {
      var ne = yg(), Ae = f(ne);
      {
        var De = (mt) => {
          var ut = bg(), At = f(ut);
          N(() => L(At, e(i) || a())), b(mt, ut);
        };
        K(Ae, (mt) => {
          (e(i) || a()) && mt(De);
        });
      }
      var it = h(Ae, 2), bt = f(it);
      let Fe;
      var Oe = h(f(bt)), ct = f(Oe), vt = h(Oe, 4);
      let kt;
      var pt = f(vt), J = h(bt, 2), be = h(J, 2), Be = h(be, 2), et = h(Be, 2), gt = f(et);
      Rn(it, (mt) => Pn?.(mt)), N(
        (mt, ut, At) => {
          Fe = Jt(bt, "", Fe, mt), L(ct, ut), kt = Ye(vt, 1, "svelte-1bn1j5r", null, kt, { some: e(I).discarding }), L(pt, At), Be.disabled = !e(_).length, et.disabled = !e(l), L(gt, e(M) ? `Add ${e(M)}` : "Finish");
        },
        [
          () => ({ "--digits": `${ft(e(s).length).length ?? ""}ch` }),
          () => ft(e(I).keeping),
          () => ft(e(I).discarding)
        ]
      ), X("click", J, () => g(k, "cancel")), X("click", be, () => g(k, "keys")), X("click", Be, W), X("click", et, () => g(k, "add")), b(le, ne);
    };
    K(_t, (le) => {
      (e(l) || e(i)) && le(Ie);
    });
  }
  var Ze = h(_t, 2);
  {
    var pe = (le) => {
      {
        let ne = /* @__PURE__ */ q(() => ye(e(m).shot));
        Fi(le, {
          get x() {
            return e(m).x;
          },
          get y() {
            return e(m).y;
          },
          get items() {
            return e(ne);
          },
          onclose: () => g(m, null)
        });
      }
    };
    K(Ze, (le) => {
      e(m) && le(pe);
    });
  }
  var _e = h(Ze, 2);
  {
    var Re = (le) => {
      const ne = /* @__PURE__ */ q(() => e(C).get(e(u)[e(d)].g));
      {
        let Ae = /* @__PURE__ */ q(() => e(A).has(e(u)[e(d)].s));
        dg(le, {
          get members() {
            return e(u);
          },
          get index() {
            return e(d);
          },
          get kept() {
            return e(o);
          },
          get best() {
            return e(Ae);
          },
          get group() {
            return e(ne);
          },
          ongo: (De) => xe(e(d) + De),
          onflip: () => de([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => te(e(u)[e(d)].g),
          onclose: () => g(w, !1)
        });
      }
    };
    K(_e, (le) => {
      e(w) && e(u)[e(d)] && le(Re);
    });
  }
  var qe = h(_e, 2);
  {
    var nt = (le) => {
      {
        let ne = /* @__PURE__ */ q(() => e(M) ? `Add ${e(M)}?` : "Finish without adding any?"), Ae = /* @__PURE__ */ q(() => e(M) ? `Add ${e(M)}` : "Finish");
        Rl(le, {
          get title() {
            return e(ne);
          },
          get yes() {
            return e(Ae);
          },
          onno: () => g(k, ""),
          onyes: async () => {
            g(k, ""), await $, t.onadd();
          },
          children: (De, it) => {
            var bt = xg(), Fe = f(bt);
            {
              var Oe = (be) => {
                var Be = Tc(), et = f(Be);
                N((gt) => L(et, `${gt ?? ""} will be copied into the library.`), [() => na(e(I).bytes)]), b(be, Be);
              };
              K(Fe, (be) => {
                e(M) && be(Oe);
              });
            }
            var ct = h(Fe, 2);
            {
              var vt = (be) => {
                var Be = Tc(), et = f(Be);
                N((gt) => L(et, `The ${gt ?? ""} discarded will be remembered as turned down.`), [() => ft(e(I).discarding)]), b(be, Be);
              };
              K(ct, (be) => {
                e(I).discarding && be(vt);
              });
            }
            var kt = h(ct, 2), pt = h(f(kt)), J = f(pt);
            N(
              (be) => {
                ve(pt, "title", t.batch.source), L(J, be);
              },
              [() => gl(t.batch.source)]
            ), b(De, bt);
          },
          $$slots: { default: !0 }
        });
      }
    }, wt = (le) => {
      Rl(le, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => g(k, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (ne, Ae) => {
          var De = kg();
          b(ne, De);
        },
        $$slots: { default: !0 }
      });
    }, Et = (le) => {
      Rl(le, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => g(k, ""),
        onyes: () => g(k, ""),
        children: (ne, Ae) => {
          var De = Eg(), it = Xe(De);
          xt(
            it,
            20,
            () => [
              ["Arrows", "move"],
              ["Enter", "open or close the large view"],
              [
                "↑ ↓",
                "in the large view, the last or next set of look-alikes"
              ],
              ["X", "discard, or take it back"],
              ["K", "keep"],
              ["B", "keep only the best of the look-alikes"],
              ["A", "keep all of the look-alikes"],
              ["Shift X", "discard all of the look-alikes"],
              ["U", "undo"]
            ],
            ([bt, Fe]) => bt,
            (bt, Fe) => {
              var Oe = /* @__PURE__ */ q(() => cs(Fe, 2));
              let ct = () => e(Oe)[0], vt = () => e(Oe)[1];
              var kt = Mg(), pt = Xe(kt);
              xt(pt, 20, () => ct().split(" "), (Be) => Be, (Be, et) => {
                var gt = Sg(), mt = f(gt);
                N(() => L(mt, et)), b(Be, gt);
              });
              var J = h(pt, 2), be = f(J);
              N(() => L(be, vt())), b(bt, kt);
            }
          ), b(ne, De);
        },
        $$slots: { default: !0 }
      });
    };
    K(qe, (le) => {
      e(k) === "add" ? le(nt) : e(k) === "cancel" ? le(wt, 1) : e(k) === "keys" && le(Et, 2);
    });
  }
  N(() => {
    Ne = Jt(He, "", Ne, { "padding-top": `${e(R) + 30}px` }), Te = Jt(Qe, "", Te, { height: `${e(z).height ?? ""}px` });
  }), ov("y", () => e(S), (le) => g(S, le, !0)), md("innerHeight", (le) => g(T, le, !0)), X("pointermove", Qe, ke), Ir(Qe, "clientWidth", (le) => g(x, le)), b(n, Je), Ft();
}
Bt(["click", "pointermove"]);
var Rg = /* @__PURE__ */ E('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Pg = /* @__PURE__ */ E('<div class="drive none svelte-n43wxv"> </div>'), zg = /* @__PURE__ */ E('<p class="error svelte-n43wxv" role="alert"> </p>'), Og = /* @__PURE__ */ E(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Cg(n, t) {
  jt(t, !0);
  let a = se(t, "error", 3, ""), r = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(
    null
    // until the first answer
  ), o = /* @__PURE__ */ V(!1), l = /* @__PURE__ */ V(""), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V(void 0);
  async function u() {
    g(s, (await Ra.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  bn(() => {
    u();
    const v = setInterval(u, 4e3);
    return () => clearInterval(v);
  });
  async function d() {
    g(o, !0), g(i, "");
    try {
      const v = (await Ra.pick()).path;
      v && (g(r, v, !0), await Nr(), e(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (v) {
      g(i, v.message, !0);
    } finally {
      g(o, !1);
    }
  }
  async function p(v) {
    g(l, v, !0), g(i, ""), await t.onscan(v), g(l, "");
  }
  ji(n, {
    title: "Where are the new photos?",
    children: (v, w) => {
      var k = Og(), _ = h(Xe(k), 2);
      xt(
        _,
        17,
        () => e(s) ?? [],
        (M) => M.path,
        (M, D) => {
          var H = Rg(), G = h(f(H), 2), B = f(G), ae = f(B), ie = h(B, 2), $ = f(ie), ee = h(G, 2), de = f(ee);
          N(
            (W, Y) => {
              H.disabled = !!e(l), ve(H, "title", e(D).path), L(ae, e(D).label || "Card"), L($, `${W ?? ""} · ${Y ?? ""} on it`), L(de, e(l) === e(D).path ? "Starting…" : "Find new photos");
            },
            [
              () => gl(e(D).path, 40),
              () => na(e(D).used)
            ]
          ), X("click", H, () => p(e(D).path)), b(M, H);
        },
        (M) => {
          var D = Pg(), H = f(D);
          N(() => L(H, e(s) ? "Put a card in and it will show up here." : "")), b(M, D);
        }
      );
      var m = h(_, 2), x = h(f(m), 2), S = f(x);
      dl(S, !0);
      var T = h(S, 2), R = f(T), C = h(T, 2);
      let A;
      var z = f(C);
      Gn(C, (M) => g(c, M), () => e(c));
      var j = h(m, 2);
      {
        var I = (M) => {
          var D = zg(), H = f(D);
          N(() => L(H, e(i) || a())), b(M, D);
        };
        K(j, (M) => {
          (e(i) || a()) && M(I);
        });
      }
      N(
        (M, D) => {
          ve(S, "title", e(r)), T.disabled = e(o), L(R, e(o) ? "Choosing…" : "Choose…"), A = Ye(C, 1, "menu", null, A, M), C.disabled = D, L(z, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Ct("submit", m, (M) => {
        M.preventDefault(), p(e(r));
      }), ps(S, () => e(r), (M) => g(r, M)), X("click", T, d), b(v, k);
    },
    $$slots: { default: !0 }
  }), Ft();
}
Bt(["click"]);
var Lg = /* @__PURE__ */ E('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Ng = /* @__PURE__ */ Zn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Ig = /* @__PURE__ */ E('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Dg = /* @__PURE__ */ E('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), jg = /* @__PURE__ */ E('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Fg = /* @__PURE__ */ E('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Bg = /* @__PURE__ */ E('<button class="menu">Cancel import</button>'), Hg = /* @__PURE__ */ E('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), qg = /* @__PURE__ */ E('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Ug = /* @__PURE__ */ E('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Wg(n, t) {
  jt(t, !0);
  const a = {
    finding: "Finding the photos",
    reading: "Checking them against your library",
    dates: "Reading when they were taken",
    previews: "Making previews",
    comparing: "Finding look-alikes",
    copying: "Copying into the library",
    arranging: "Arranging them in the grid",
    checking: "Checking everything arrived"
  }, r = [
    ["new", "new"],
    ["library", "already in the library"],
    ["turned_down", "turned down before"],
    ["repeat", "repeats of another"],
    ["unreadable", "could not be opened"]
  ], s = /* @__PURE__ */ q(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ q(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ q(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ q(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ q(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (k) => e(c) ? na(k) : ft(k), d = /* @__PURE__ */ q(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), p = /* @__PURE__ */ q(() => e(d) > 0.05 ? Mp(e(l).left) : ""), v = /* @__PURE__ */ q(() => r.filter(([k]) => k === "new" || t.batch?.counts[k])), w = /* @__PURE__ */ q(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let k = /* @__PURE__ */ q(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    ji(n, {
      get title() {
        return e(k);
      },
      children: (_, m) => {
        var x = Ug(), S = Xe(x), T = f(S), R = h(S, 2);
        {
          var C = (A) => {
            var z = qg(), j = Xe(z);
            go(j, () => e(i), (W) => {
              var Y = Lg();
              let te;
              var Q = f(Y);
              let ye;
              N(
                (xe) => {
                  te = Ye(Y, 1, "track svelte-1p70u5a", null, te, { unknown: t.running && !e(d) }), ve(Y, "aria-label", a[e(o)[e(i)]]), ve(Y, "aria-valuenow", xe), ye = Jt(Q, "", ye, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), b(W, Y);
            });
            var I = h(j, 2), M = f(I), D = f(M), H = h(M, 2), G = f(H), B = h(I, 2);
            xt(B, 22, () => e(o), (W) => W, (W, Y, te) => {
              var Q = Ig();
              let ye;
              var xe = f(Q), ue = f(xe);
              {
                var he = (Ve) => {
                  var Z = Ng();
                  b(Ve, Z);
                };
                K(ue, (Ve) => {
                  e(te) < e(i) && Ve(he);
                });
              }
              var ke = h(xe);
              N(() => {
                ve(Q, "aria-current", e(te) === e(i) ? "step" : void 0), ye = Ye(Q, 1, "svelte-1p70u5a", null, ye, {
                  done: e(te) < e(i),
                  now: e(te) === e(i),
                  still: !t.running
                }), L(ke, ` ${a[Y] ?? ""}`);
              }), b(W, Q);
            });
            var ae = h(B, 2);
            {
              var ie = (W) => {
                var Y = jg(), te = f(Y), Q = f(te), ye = f(Q), xe = h(Q), ue = f(xe), he = h(te, 2);
                xt(he, 17, () => e(v), ([ke, Ve]) => ke, (ke, Ve) => {
                  var Z = /* @__PURE__ */ q(() => cs(e(Ve), 2));
                  let me = () => e(Z)[0], ce = () => e(Z)[1];
                  var ge = Dg(), Je = f(ge), tt = f(Je), He = h(Je), Ne = f(He);
                  N(
                    (Qe) => {
                      Ye(ge, 1, hl(me()), "svelte-1p70u5a"), L(tt, Qe), L(Ne, ce());
                    },
                    [
                      () => t.batch?.files ? ft(t.batch.counts[me()] ?? 0) : "–"
                    ]
                  ), b(ke, ge);
                }), N(
                  (ke, Ve) => {
                    L(ye, ke), L(ue, `found${Ve ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? ft(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${na(t.batch.bytes)}` : ""
                  ]
                ), b(W, Y);
              };
              K(ae, (W) => {
                e(s) || W(ie);
              });
            }
            var $ = h(ae, 2);
            {
              var ee = (W) => {
                var Y = Fg(), te = h(f(Y), 2);
                X("click", te, function(...Q) {
                  t.onstop?.apply(this, Q);
                }), b(W, Y);
              }, de = (W) => {
                var Y = Hg(), te = f(Y);
                let Q;
                var ye = f(te), xe = h(te, 2);
                {
                  var ue = (ke) => {
                    var Ve = Bg();
                    X("click", Ve, function(...Z) {
                      t.oncancel?.apply(this, Z);
                    }), b(ke, Ve);
                  };
                  K(xe, (ke) => {
                    e(s) || ke(ue);
                  });
                }
                var he = h(xe, 2);
                N(
                  (ke) => {
                    Q = Ye(te, 1, "svelte-1p70u5a", null, Q, ke), L(ye, e(w));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(w)) })
                  ]
                ), X("click", he, function(...ke) {
                  t.oncontinue?.apply(this, ke);
                }), b(W, Y);
              };
              K($, (W) => {
                t.running ? W(ee) : W(de, -1);
              });
            }
            N(
              (W) => {
                L(D, `${W ?? ""} `), L(G, t.running ? e(p) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), b(A, z);
          };
          K(R, (A) => {
            t.running !== "drop" && A(C);
          });
        }
        N(
          (A) => {
            ve(S, "title", t.batch?.source), L(T, `${A ?? ""} `);
          },
          [
            () => t.batch ? gl(t.batch.source, 72) : ""
          ]
        ), b(_, x);
      },
      $$slots: { default: !0 }
    });
  }
  Ft();
}
Bt(["click"]);
var Yg = /* @__PURE__ */ E('<p class="quiet svelte-1aecffl"> </p>'), Kg = /* @__PURE__ */ E("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Gg = /* @__PURE__ */ E('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Xg(n, t) {
  jt(t, !0);
  let a = /* @__PURE__ */ V(null), r = /* @__PURE__ */ V("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ V(qt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ q(() => e(a)?.batch ?? null), i = /* @__PURE__ */ q(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      g(a, await Ra.status(), !0), g(r, "");
    } catch (_) {
      g(r, _.message, !0);
    }
  }
  async function u(_) {
    try {
      await _(), await c();
    } catch (m) {
      await c(), g(r, m.message, !0);
    }
  }
  zt(() => {
    const _ = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], m = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = _ ? `${_}…` : m ?? "Add photos";
  }), bn(() => {
    let _ = 0;
    const m = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), _ = setTimeout(m, e(a)?.running ? 600 : 5e3);
    };
    return m(), () => clearTimeout(_);
  });
  function d() {
    g(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var p = ta(), v = Xe(p);
  {
    var w = (_) => {
      {
        let m = /* @__PURE__ */ q(() => e(a).error || e(r));
        Ag(_, {
          get batch() {
            return e(l);
          },
          onadd: () => u(Ra.add),
          oncancel: () => u(Ra.drop),
          get error() {
            return e(m);
          }
        });
      }
    }, k = (_) => {
      var m = Gg(), x = Xe(m);
      Eo(x, {});
      var S = h(x, 2), T = f(S);
      {
        var R = (I) => {
          var M = Yg(), D = f(M);
          N(() => L(D, e(r) || "Loading…")), b(I, M);
        }, C = (I) => {
          var M = Kg();
          b(I, M);
        }, A = (I) => {
          {
            let M = /* @__PURE__ */ q(() => e(r) || e(a).error);
            Cg(I, {
              onscan: (D) => u(() => Ra.scan(D)),
              get error() {
                return e(M);
              }
            });
          }
        }, z = (I) => {
          jp(I, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, j = (I) => {
          {
            let M = /* @__PURE__ */ q(() => e(i) === "start" ? null : e(l)), D = /* @__PURE__ */ q(() => e(r) || e(a).error);
            Wg(I, {
              get batch() {
                return e(M);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(D);
              },
              onstop: () => u(Ra.stop),
              oncontinue: () => u(() => e(i) === "adding" ? Ra.add() : Ra.scan()),
              oncancel: () => u(Ra.drop)
            });
          }
        };
        K(T, (I) => {
          e(a) === null ? I(R) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? I(A, 2) : e(i) === "done" && !e(a).running ? I(z, 3) : I(j, -1) : I(C, 1);
        });
      }
      b(_, m);
    };
    K(v, (_) => {
      e(i) === "review" && !e(a).running ? _(w) : _(k, -1);
    });
  }
  b(n, p), Ft();
}
class Vg {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, a) {
    this.#e = t, this.#n = Bu(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Jg = /\(.+\)/, Zg = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Qg extends Vg {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = Jg.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => Zg.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => Ch(s, "change", o)
    );
  }
}
const Bs = "G:\\photos", Ac = [
  {
    id: 0,
    name: "no_image_content",
    title: "Excluded so far",
    blurb: "What each exclude rule takes out. Delete a rule to undo it.",
    sheet: !1,
    rule: !1,
    heading: ["rule", ""],
    picker: "By rule",
    toRule: () => null
  },
  {
    id: 1,
    name: "containers",
    title: "Folder names",
    blurb: "Apps and tools fill folders such as caches and downloaded packages. A rule here matches every folder with that name.",
    heading: ["folder name", "folders"],
    // The leaderboard is the survey-time rollup over the WHOLE inventory and
    // does not move as you type. Re-costing it live is 1.9-3.2 s because the
    // top 50 segments span 1,953,553 of the 2,894,845 rows in the segment
    // index, so it is offered as a button and never as a default.
    relive: "Count only what is still kept",
    picker: "Folders by name",
    prompt: "Pick a folder name",
    toRule: (n) => ({ column: "dir_segment", op: "=", value: n.key })
  },
  {
    id: 2,
    name: "file_type",
    title: "File type",
    blurb: "Every file type you are still keeping.",
    heading: ["extension", ""],
    label: (n) => n.key === "" ? "(no extension)" : n.key,
    picker: "File types",
    prompt: "Pick a file type",
    toRule: (n) => ({ column: "ext", op: "=", value: n.key })
  },
  {
    id: 3,
    name: "dimensions",
    title: "Image size",
    blurb: "Small images are mostly icons and web graphics. Each size includes all the smaller ones.",
    heading: ["long side", ""],
    label: (n) => n.key === "unknown" ? "unknown" : n.key.startsWith(">") ? `over ${n.key.slice(1)} px` : `${n.key.slice(2)} px or less`,
    // Bands are cumulative: one `long_edge <= N` rule takes the smaller ones too.
    picker: "Sizes",
    prompt: "Pick a size",
    toRule: (n) => n.key === "unknown" ? { column: "long_edge", op: "is null", value: null } : n.key === ">1024" ? { column: "long_edge", op: ">", value: 1024 } : { column: "long_edge", op: "<=", value: Number(n.key.replace("<=", "")) }
  },
  {
    id: 4,
    name: "exact_dimensions",
    title: "Exact size",
    blurb: "Screenshots share a few exact sizes, those of your screens and phones.",
    heading: ["width x height", ""],
    picker: "Exact sizes",
    prompt: "Pick a size",
    toRule: (n) => ({ column: "dims", op: "=", value: n.key })
  },
  {
    id: 5,
    name: "camera",
    title: "Camera information",
    blurb: "Sorts files by whether they say which camera took them. No rule is saved here, because messaging apps remove that information.",
    rule: !1,
    heading: ["camera", ""],
    label: (n) => n.key === "exif camera" ? "with camera info" : "without camera info",
    // No saved rule, but the rows still route into the sheet: that is the
    // ordering this screen exists to provide.
    picker: "Camera information",
    prompt: "Pick with or without",
    toRule: (n) => ({
      column: "camera",
      op: "=",
      value: n.key === "exif camera" ? 1 : 0
    })
  },
  {
    id: 6,
    name: "source_folder",
    title: "Source folder",
    blurb: "Your top folders, then the folders inside each one.",
    heading: ["folder", ""],
    drill: !0,
    picker: "Folders",
    prompt: "Pick a folder",
    toRule: (n, t) => ({
      column: "dir_under",
      op: "=",
      value: t ? `${Bs}\\${t}\\${n.key}` : `${Bs}\\${n.key}`
    })
  },
  {
    id: 7,
    name: "undecided",
    title: "Everything still undecided",
    blurb: "Everything your rules still keep, as thumbnails. Look through it before you apply.",
    table: !1,
    heading: [],
    toRule: () => null
  },
  {
    id: 8,
    name: "directory_tree",
    title: "Folder tree",
    blurb: "Folders that still hold kept files, biggest first. Excluding one takes its subfolders too.",
    // The tree is this screen's picker, so there is no aggregate table and the
    // contact sheet waits for a folder to be clicked rather than paging the
    // whole remainder the way screen 7 does.
    table: !1,
    tree: !0,
    heading: [],
    // Whatever the tree hands back is already the lowercased form a `dir_under`
    // rule stores, so the row's own path is the value unchanged.
    picker: "Folder tree",
    prompt: "Pick a folder",
    toRule: (n) => ({ column: "dir_under", op: "=", value: n.key })
  }
];
function Od(n) {
  const t = Math.max(n.lastIndexOf("\\"), n.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = n.slice(0, t), r = Bs.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Hi(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function $g(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const Rc = { width: "wide", height: "tall", long_edge: "on the long side" };
function tl(n) {
  const { column: t, op: a, value: r } = n;
  if (t in Rc)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${Rc[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function e1(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function Cd(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && e1(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const Oo = (n, t = Qt, a = Qt, r = Qt, s = Qt) => {
  var o = t1(), l = f(o), i = f(l), c = h(l, 2), u = f(c), d = f(u), p = h(u, 2), v = f(p);
  N(
    (w, k) => {
      Ye(l, 1, hl(t()), "svelte-1vgp6n7"), L(i, a()), L(d, w), L(v, k);
    },
    [
      () => r() === void 0 ? "…" : ft(r()),
      () => r() === void 0 ? "" : na(s())
    ]
  ), b(n, o);
};
var t1 = /* @__PURE__ */ E('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), n1 = /* @__PURE__ */ E('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function a1(n, t) {
  jt(t, !0);
  let a = se(t, "counts", 3, null), r = se(t, "files", 3, null), s = se(t, "filesAt", 3, null), o = se(t, "stale", 3, !1), l = se(t, "busy", 3, !1);
  const i = /* @__PURE__ */ q(() => r() === "loading");
  var c = n1(), u = f(c);
  let d;
  var p = h(f(u), 2), v = f(p);
  Oo(v, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var w = h(v, 2);
  Oo(w, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var k = h(u, 2), _ = h(f(k), 2), m = f(_);
  let x;
  var S = f(m);
  Oo(S, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var T = h(S, 2);
  Oo(T, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var R = h(m, 2), C = f(R), A = h(_, 2);
  let z;
  var j = f(A);
  {
    var I = (G) => {
      var B = fn("This can take half a minute.");
      b(G, B);
    }, M = (G) => {
      var B = fn("Rules changed since this count. Recounting can take half a minute.");
      b(G, B);
    }, D = (G) => {
      var B = fn();
      N(() => L(B, `Saved rules only, counted at ${s() ?? ""}.`)), b(G, B);
    }, H = (G) => {
      var B = fn("Not counted yet.");
      b(G, B);
    };
    K(j, (G) => {
      e(i) ? G(I) : o() ? G(M, 1) : r() ? G(D, 2) : G(H, -1);
    });
  }
  N(() => {
    d = Ye(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), x = Ye(m, 1, "svelte-1vgp6n7", null, x, { outdated: o() || e(i) }), R.disabled = e(i), L(C, e(i) ? "Counting…" : "Recount"), z = Ye(A, 1, "svelte-1vgp6n7", null, z, { stale: o() });
  }), X("click", R, function(...G) {
    t.onfiles?.apply(this, G);
  }), b(n, c), Ft();
}
Bt(["click"]);
function Ld(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function r1(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function s1(n, t, a) {
  if (n.one) return a === n.options[0].value ? [] : [a];
  const r = t[n.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function Nd(n, t) {
  return n.flatMap(
    (a) => (t[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let Pc = "";
var o1 = /* @__PURE__ */ E('<span class="badge"> </span>'), l1 = /* @__PURE__ */ E('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), i1 = /* @__PURE__ */ E('<button class="link">Name people</button>'), c1 = /* @__PURE__ */ E('<button class="link">Share</button>'), u1 = /* @__PURE__ */ E('<button class="link">Clear</button>'), d1 = /* @__PURE__ */ E('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), f1 = /* @__PURE__ */ E('<span class="n"> </span>'), h1 = /* @__PURE__ */ E('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), v1 = /* @__PURE__ */ E('<p class="quiet svelte-19tg5h7"> </p>'), p1 = /* @__PURE__ */ E('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), g1 = /* @__PURE__ */ E('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Id(n, t) {
  jt(t, !0);
  let a = se(t, "dimensions", 19, () => []), r = se(t, "filters", 19, () => ({})), s = se(t, "onfilter", 3, () => {
  });
  const o = 20, l = {
    kind: 0,
    year: 1,
    month: 1,
    taste: 2,
    person: 2,
    people: 2,
    camera: 3,
    lens: 3,
    ext: 3,
    root: 3,
    orient: 4,
    res: 4,
    size: 4,
    gps: 5,
    pair: 5,
    dup: 5,
    dated: 5
  }, i = (R) => {
    const [C, A] = [
      l[a()[R - 1]?.name],
      l[a()[R].name]
    ];
    return C !== void 0 && A !== void 0 && C !== A;
  };
  let c = /* @__PURE__ */ V(qt(Pc)), u = /* @__PURE__ */ V("");
  const d = (R) => r()[R] ?? [], p = /* @__PURE__ */ q(() => a().find((R) => R.name === e(c)) ?? a().find((R) => d(R.name).length > 0) ?? a().find(({ one: R, options: C }) => !R && C.length > 3) ?? // a list worth a look
  a()[0]), v = /* @__PURE__ */ q(() => e(u).trim().toLowerCase().split(/\s+/)), w = /* @__PURE__ */ q(() => (e(p)?.options ?? []).filter((R) => e(v).every((C) => R.label.toLowerCase().includes(C))));
  function k(R) {
    g(c, Pc = R, !0), g(u, "");
  }
  function _(R) {
    R.key !== "Escape" || !e(u) || (R.preventDefault(), R.stopPropagation(), g(u, ""));
  }
  var m = g1(), x = f(m);
  xt(x, 23, a, (R) => R.name, (R, C, A, z) => {
    const j = /* @__PURE__ */ q(() => d(e(C).name).length);
    var I = l1();
    let M;
    var D = f(I), H = f(D), G = h(D, 2);
    {
      var B = (ae) => {
        var ie = o1(), $ = f(ie);
        N(() => L($, e(j))), b(ae, ie);
      };
      K(G, (ae) => {
        e(j) && ae(B);
      });
    }
    N(
      (ae) => {
        M = Ye(I, 1, "item kind svelte-19tg5h7", null, M, ae), ve(I, "aria-selected", e(C) === e(p)), ve(I, "data-current", e(C) === e(p)), L(H, e(C).title);
      },
      [
        () => ({
          here: e(C) === e(p),
          starts: i(e(A))
        })
      ]
    ), X("click", I, () => k(e(C).name)), b(R, I);
  });
  var S = h(x, 2);
  {
    var T = (R) => {
      var C = p1(), A = f(C), z = f(A), j = f(z), I = h(z, 2);
      {
        var M = (ee) => {
          var de = i1();
          X("click", de, () => location.assign("/people")), b(ee, de);
        }, D = (ee) => {
          var de = c1();
          X("click", de, () => location.assign("/accounts")), b(ee, de);
        };
        K(I, (ee) => {
          e(p).name === "person" && !mn ? ee(M) : e(p).name === "person" && ls && ee(D, 1);
        });
      }
      var H = h(I, 2);
      {
        var G = (ee) => {
          var de = u1();
          X("click", de, () => s()(e(p).name, [])), b(ee, de);
        }, B = /* @__PURE__ */ q(() => d(e(p).name).length);
        K(H, (ee) => {
          e(B) && ee(G);
        });
      }
      var ae = h(A, 2);
      {
        var ie = (ee) => {
          var de = d1();
          N(() => ve(de, "aria-label", `Search ${e(p).title ?? ""}`)), X("keydown", de, _), ps(de, () => e(u), (W) => g(u, W)), b(ee, de);
        };
        K(ae, (ee) => {
          e(p).options.length > o && ee(ie);
        });
      }
      var $ = h(ae, 2);
      xt(
        $,
        21,
        () => e(w),
        (ee) => ee.value,
        (ee, de) => {
          const W = /* @__PURE__ */ q(() => r1(e(p), r(), e(de).value));
          var Y = h1();
          let te;
          var Q = f(Y), ye = h(Q, 2), xe = f(ye), ue = h(ye, 2);
          {
            var he = (ke) => {
              var Ve = f1(), Z = f(Ve);
              N((me) => L(Z, me), [() => ft(e(de).count)]), b(ke, Ve);
            };
            K(ue, (ke) => {
              e(de).count !== null && ke(he);
            });
          }
          N(() => {
            te = Ye(Y, 1, "item", null, te, { on: e(W) }), ve(Y, "role", e(p).one ? "radio" : "checkbox"), ve(Y, "aria-checked", e(W)), ve(Y, "title", e(de).label), Ye(Q, 1, hl(e(p).one ? "tickmark" : "box")), L(xe, e(de).label);
          }), X("click", Y, () => s()(e(p).name, s1(e(p), r(), e(de).value))), b(ee, Y);
        },
        (ee) => {
          var de = v1(), W = f(de);
          N((Y) => L(W, Y), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), b(ee, de);
        }
      ), N(() => {
        ve(C, "aria-label", e(p).title), L(j, e(p).title), ve($, "role", e(p).one ? "radiogroup" : null), ve($, "aria-label", e(p).one ? e(p).title : null);
      }), b(R, C);
    };
    K(S, (R) => {
      e(p) && R(T);
    });
  }
  b(n, m), Ft();
}
Bt(["click", "keydown"]);
const Dd = "photolib.mix";
function m1(n, t) {
  return n[t.name] ?? t.start;
}
function w1(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function jd(n) {
  return Object.keys(n).length > 0;
}
function zc(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function Oc(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function _1(n, t = Math.random) {
  const a = n.filter((s) => s.style), r = {};
  for (const s of n)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function b1() {
  try {
    const n = JSON.parse(localStorage.getItem(Dd) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function y1(n) {
  try {
    localStorage.setItem(Dd, JSON.stringify(n));
  } catch {
  }
  return n;
}
var x1 = /* @__PURE__ */ E('<button class="link">Reset</button>'), k1 = /* @__PURE__ */ E('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), S1 = /* @__PURE__ */ E('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), M1 = /* @__PURE__ */ E('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Fd(n, t) {
  jt(t, !0);
  let a = se(t, "groups", 19, () => []), r = se(t, "mix", 19, () => ({})), s = se(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ V(qt({ ...r() }));
  const l = Sd((x) => s()(x), 220);
  cv(() => l.now(Qi(e(o))));
  const i = /* @__PURE__ */ q(() => a().flatMap((x) => x.sliders));
  function c(x, S) {
    g(o, w1(e(o), x, S), !0), l(Qi(e(o)));
  }
  function u(x) {
    g(o, x, !0), l.now(x);
  }
  var d = M1(), p = f(d), v = h(f(p), 2), w = h(v, 2);
  {
    var k = (x) => {
      var S = x1();
      X("click", S, () => u({})), b(x, S);
    }, _ = /* @__PURE__ */ q(() => jd(e(o)));
    K(w, (x) => {
      e(_) && x(k);
    });
  }
  var m = h(p, 2);
  xt(m, 21, a, (x) => x.title, (x, S) => {
    var T = S1(), R = f(T), C = f(R), A = h(R, 2);
    xt(A, 17, () => e(S).sliders, (z) => z.name, (z, j) => {
      const I = /* @__PURE__ */ q(() => m1(e(o), e(j)));
      var M = k1();
      let D;
      var H = f(M), G = f(H), B = h(H, 2);
      let ae;
      var ie = f(B);
      N(
        ($) => {
          ve(M, "title", e(j).about), D = Ye(M, 1, "svelte-1t49skv", null, D, { moved: e(j).name in e(o) }), L(G, e(j).label), ae = Jt(B, "", ae, { "--at": (e(I) + 100) / 200 }), vr(ie, e(I)), ve(ie, "aria-label", e(j).label), ve(ie, "aria-valuetext", $);
        },
        [
          () => e(I) === 0 ? "Not counted" : `${Math.abs(e(I))}% ${e(I) < 0 ? "less" : "more"}`
        ]
      ), X("input", ie, ($) => c(e(j), $.currentTarget.valueAsNumber)), X("dblclick", ie, () => c(e(j), e(j).start)), b(z, M);
    }), N(() => L(C, e(S).title)), b(x, T);
  }), X("click", v, () => u(_1(e(i)))), b(n, d), Ft();
}
Bt(["click", "input", "dblclick"]);
var E1 = /* @__PURE__ */ E('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function to(n, t) {
  jt(t, !0);
  let a = se(t, "left", 3, 0), r = /* @__PURE__ */ V(null);
  bn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = E1();
  let o;
  var l = f(s);
  Mo(l, () => t.children), Gn(s, (i) => g(r, i), () => e(r)), Rn(s, (i) => Pn?.(i)), N(() => {
    ve(s, "aria-label", t.label), o = Jt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), X("keydown", s, function(...i) {
    ml?.apply(this, i);
  }), ka(1, s, () => el, () => ({ duration: 180 })), ka(2, s, () => el, () => ({ duration: 110 })), b(n, s), Ft();
}
Bt(["keydown"]);
var T1 = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), A1 = /* @__PURE__ */ E('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), R1 = /* @__PURE__ */ E('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), P1 = /* @__PURE__ */ E("<!> <!>", 1), z1 = /* @__PURE__ */ E('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), O1 = /* @__PURE__ */ E('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Bd(n, t) {
  jt(t, !0);
  let a = se(t, "offered", 3, null), r = se(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = se(t, "none", 3, !1), o = se(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ q(() => a()?.levels ?? []), i = /* @__PURE__ */ q(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ V(null);
  function u(T) {
    const R = { ...t.stacking, ...T };
    r().photos > 0 ? g(c, R, !0) : o()(R);
  }
  function d(T) {
    T !== e(i) && u({ level: T === a().default ? null : T });
  }
  var p = O1(), v = f(p), w = h(f(v), 2);
  let k;
  var _ = h(v, 2);
  {
    var m = (T) => {
      var R = P1(), C = Xe(R);
      {
        var A = (I) => {
          var M = A1(), D = h(f(M), 2);
          xt(D, 21, () => e(l), (B) => B.value, (B, ae) => {
            var ie = T1();
            let $;
            var ee = f(ie);
            N(() => {
              $ = Ye(ie, 1, "segment", null, $, { on: e(ae).value === e(i) }), ve(ie, "aria-checked", e(ae).value === e(i)), L(ee, e(ae).label);
            }), X("click", ie, () => d(e(ae).value)), b(B, ie);
          });
          var H = h(D, 2), G = f(H);
          N((B) => L(G, B), [
            () => e(l).find((B) => B.value === e(i))?.hint ?? ""
          ]), b(I, M);
        };
        K(C, (I) => {
          e(l).length && I(A);
        });
      }
      var z = h(C, 2);
      {
        var j = (I) => {
          var M = R1();
          b(I, M);
        };
        K(z, (I) => {
          s() && I(j);
        });
      }
      b(T, R);
    };
    K(_, (T) => {
      t.stacking.on && T(m);
    });
  }
  var x = h(_, 2);
  {
    var S = (T) => {
      var R = z1(), C = f(R), A = f(C), z = h(C, 2), j = f(z), I = h(j, 2);
      N(
        (M) => L(A, `This clears your selection of ${M ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => ft(r().photos)]
      ), X("click", j, () => g(c, null)), X("click", I, () => {
        const M = e(c);
        g(c, null), o()(M);
      }), b(T, R);
    };
    K(x, (T) => {
      e(c) && T(S);
    });
  }
  N(() => {
    ve(v, "aria-checked", t.stacking.on), k = Ye(w, 1, "switch", null, k, { on: t.stacking.on });
  }), X("click", v, () => u({ on: !t.stacking.on })), b(n, p), Ft();
}
Bt(["click"]);
var C1 = /* @__PURE__ */ E('<img alt="" draggable="false" class="svelte-ii3ogz"/>'), L1 = /* @__PURE__ */ E('<button class="item svelte-ii3ogz" data-item=""><!> <span class="name"> </span> <span class="n"> </span></button>'), N1 = /* @__PURE__ */ E('<div class="who svelte-ii3ogz" data-col=""><h2 class="legend svelte-ii3ogz">Who is not in these?</h2> <!></div>');
function Hd(n, t) {
  jt(t, !0);
  let a = se(t, "disabled", 3, !1);
  var r = N1(), s = h(f(r), 2);
  xt(s, 17, () => t.people, (o) => o.id, (o, l) => {
    var i = L1(), c = f(i);
    {
      var u = (k) => {
        var _ = C1();
        N(() => ve(_, "src", `/f/${e(l).face ?? ""}`)), b(k, _);
      };
      K(c, (k) => {
        e(l).face && k(u);
      });
    }
    var d = h(c, 2), p = f(d), v = h(d, 2), w = f(v);
    N(
      (k) => {
        i.disabled = a(), L(p, `Not ${e(l).name ?? ""}`), L(w, `${k ?? ""} ${e(l).photos === 1 ? "photo" : "photos"}`);
      },
      [() => ft(e(l).photos)]
    ), X("click", i, () => t.onnot(e(l))), b(o, i);
  }), b(n, r), Ft();
}
Bt(["click"]);
var I1 = /* @__PURE__ */ E('<div class="glass popover svelte-6fpzqu" role="dialog" aria-label="Who is not in these photos" tabindex="-1"><!></div>');
function D1(n, t) {
  jt(t, !0);
  let a = se(t, "disabled", 3, !1);
  const r = 272;
  let s = /* @__PURE__ */ V(null);
  const o = /* @__PURE__ */ q(() => Math.max(8, Math.min(t.x - r / 2, document.documentElement.clientWidth - r - 8)));
  bn(() => e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }));
  var l = I1();
  let i;
  var c = f(l);
  Hd(c, {
    get people() {
      return t.people;
    },
    get disabled() {
      return a();
    },
    get onnot() {
      return t.onnot;
    }
  }), Gn(l, (u) => g(s, u), () => e(s)), Rn(l, (u) => Pn?.(u)), N(() => i = Jt(l, "", i, { left: `${e(o) ?? ""}px`, width: "272px" })), X("keydown", l, function(...u) {
    ml?.apply(this, u);
  }), ka(1, l, () => Fs, () => ({ duration: 160 })), ka(2, l, () => Fs, () => ({ duration: 100 })), b(n, l), Ft();
}
Bt(["keydown"]);
const Ln = 4, Ys = 220, qd = 380, nl = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Cc = 384, j1 = 0.9;
function F1(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= Cc ? !1 : Math.max(t, a) * r >= Cc * j1;
}
const B1 = 3;
function Ud(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (nl[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function wl(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const qi = 28, di = 34, H1 = 24, al = 28, Wd = 14, Lc = 6, q1 = 2, U1 = 0.375, W1 = 0.95, Y1 = 2e-3, K1 = 0.01, G1 = 0.12, X1 = 960, V1 = 0.02, J1 = 800, Z1 = 640, Q1 = 1.5, $1 = 3, em = [1, 0.9, 0.8, 0.7], Yd = 76, Nc = 48, Yn = (n) => n.t ?? 0;
function fi(n, t, a) {
  return t === 0 || Yn(n[t]) !== Yn(n[t - 1]) ? !0 : Dr(n, t, a) !== Dr(n, t - 1, a);
}
const Ui = 8;
function Dr(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + Ui && s < n.length && Yn(n[s]) === Yn(n[t]); s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const Ic = 2 ** 20;
function tm(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length), u = t > 0 && t < n.length && Yn(n[t]) !== Yn(n[t - 1]);
  let d = s && t > 0 && !u ? Dr(n, t - 1, s) : void 0;
  for (let v = t; v < n.length; v++) {
    const w = Math.round(wl(n[v]) * Ic) / Ic, k = s ? Dr(n, v, s) : d;
    l[v - t + 1] = l[v - t] + w, i[v - t + 1] = i[v - t] + w * Ud(r, n[v]), c[v - t + 1] = c[v - t] + (k === d ? 0 : 1), d = k;
  }
  const p = (v, w) => c[w - t] - c[v - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (v, w) => l[w - t] - l[v - t],
    /** How many days start from `a` up to `b`. */
    started: p,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (v) => p(v, v + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(v, w) {
      const k = p(v + 1, w), _ = o ? (al + Ln) * p(v, w) + Wd * k : (qi - Ln) * k;
      return (a - Ln * (w - v - 1) - _ + i[w - t] - i[v - t]) / (l[w - t] - l[v - t]);
    }
  };
}
function nm(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let _ = n, m; _ < t; _ = m) {
    for (m = _ + 1; m < t && !l(m); ) m++;
    (s || !l(_) || o(_, m) < a * W1) && u.fill(1, _ - n, m - n);
  }
  const d = (_) => _ === n || _ === t || l(_) || u[_ - n] === 1, p = new Float64Array(c + 1).fill(1 / 0), v = new Int32Array(c + 1), w = new Uint8Array(c + 1);
  p[0] = 0;
  for (let _ = n + 1; _ <= t; _++) {
    if (!d(_)) continue;
    const m = _ === t ? r : l(_), x = u[_ - 1 - n];
    for (let S = _ - 1; S >= n && !(u[S - n] !== x || x && !s && i(S + 1, _)); S--) {
      if (!d(S)) continue;
      const T = o(S, _);
      let R = Math.log(T / a) ** 2;
      if (T < a && R >= p[_ - n]) break;
      let C = 0;
      if (T > a) {
        const z = Y1 + (m ? K1 : G1) * (1 - a / T);
        _ === t && !r ? R = 0 : !s && z < R && ([R, C] = [z, 1]);
      }
      s && !l(S) && i(S + 1, _) && (R += V1);
      const A = p[S - n] + R;
      A < p[_ - n] && (p[_ - n] = A, v[_ - n] = S, w[_ - n] = C);
    }
  }
  const k = [];
  for (let _ = t; _ > n; _ = k[0].from) {
    const m = v[_ - n];
    k.unshift({ from: m, to: _, height: o(m, _), short: w[_ - n] === 1 });
  }
  return k;
}
function am(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - Ui, d = tm(n, t, a, o, l, i), p = a <= Z1 && c >= qd, v = p ? a * Q1 : c / (1 + U1 * c / a), w = p ? a * $1 : J1, k = a <= X1;
  let _ = t, m = t;
  for (; _ < u; ) {
    for (; m < u && d.wide(_, m) * v < a * Lc; ) m++;
    const x = d.wide(_, m) * v < a * Lc;
    if (x && !r) break;
    const S = nm(_, m, v, x, k, d);
    x || (S.length = Math.max(1, S.length - q1));
    for (const T of S) {
      const R = T.short || T.height > w;
      s(T.from, T.to, Math.round(R ? v : T.height), R), _ = T.to;
    }
  }
  return _;
}
function Uo(n, t, a, r, s, o, l = null, i = !1, c = Ys) {
  for (; ; ) {
    const u = a < t.length ? Yn(t[a]) : 0;
    let d = a;
    for (; d < t.length && Yn(t[d]) === u; ) d++;
    const p = d < t.length, v = p ? t.slice(0, d) : t;
    if (a = rm(n, v, a, r, p || s, o, l, i, c * em[u]), !p) return a;
  }
}
function rm(n, t, a, r, s, o, l, i, c) {
  const u = n[n.length - 1];
  let d = u ? u.top + u.height + Ln : 0;
  return am(t, a, r, s, (v, w, k, _ = !1) => {
    const m = [];
    for (let R = v; l && R < w; R++) {
      if (!fi(t, R, l)) continue;
      const C = Dr(t, R, l), z = R === 0 || Yn(t[R]) !== Yn(t[R - 1]) ? void 0 : Dr(t, R - 1, l);
      m.push({ at: R, day: C, month: z === void 0 || C?.slice(0, 7) !== z?.slice(0, 7) });
    }
    const x = Yn(t[v]), S = x > 0 && (v === 0 || Yn(t[v - 1]) !== x), T = (m.length && !i ? di + (v > 0 && !S ? H1 : 0) : 0) + (S ? Yd : 0);
    n.push({ top: d + T, height: k, from: v, to: w, lead: T, loose: _, days: m, beside: i, part: S ? x : 0 }), d += T + k + Ln;
  }, o, l, i, c);
}
function wr(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += al + Ln + (l > n.from ? Wd : 0) : l > n.from && (o += qi - Ln));
    const i = Ud(r, t[l]), c = Math.round(wl(t[l]) * (n.height - i)), u = l === n.to - 1 && !n.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + Ln;
  }
  return s;
}
function zl(n, t, a, r) {
  const s = sm(n, t, a, r);
  if (!n.part) return s;
  const o = n.top - n.lead + Yd - Nc;
  return [{ at: n.from, part: n.part, x: 0, w: a, top: o, height: Nc }, ...s];
}
function sm(n, t, a, r) {
  if (!n.days.length) return [];
  const s = wr(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - Ln - al;
    return { ...o, beside: !0, leads: l === 0, x: i, w: al, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], c = n.days[l + 1], u = c ? s[c.at - n.from].x - qi / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: n.top - di, height: di };
  });
}
function om(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function lo(n, t) {
  return nl[n] ? om(t, nl[n].steps.length) : [];
}
function Wi(n, t, a, r) {
  const { steps: s, lean: o } = nl[n], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, p = (v) => ({ y: -v - r * (1 - d) / 2, s: d });
    return { rest: p(i), open: p(i + B1 * (u + 1) / t) };
  });
}
function Ol(n, t, a, r, s) {
  const o = Vn(n, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = n[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of wr(c, t, a, s))
        c.top + u.dy > r.bottom || u.x <= r.right && u.x + u.w >= r.left && l.push(u.index);
  }
  return l;
}
function Vn(n, t, a) {
  if (!n.length) return null;
  let r = 0, s = n.length - 1;
  for (; r < s; ) {
    const l = r + s >> 1;
    n[l].top + n[l].height < t ? r = l + 1 : s = l;
  }
  const o = r;
  for (s = n.length - 1; r < s; ) {
    const l = r + s + 1 >> 1;
    n[l].top <= a ? r = l : s = l - 1;
  }
  return [o, Math.max(o, r)];
}
const Hs = [95, 125, 165, Ys, 290, qd], Yi = Hs.flatMap((n, t) => t ? [Math.round(Math.sqrt(Hs[t - 1] * n)), n] : [n]);
function Os(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return Yi.reduce((a, r) => t(r) < t(a) ? r : a);
}
const wo = Hs[0], Ki = Hs[Hs.length - 1], Kd = "photos.zoom";
function fo(n, t, a = Hs) {
  const r = Os(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function Gd(n) {
  return 100 * Math.log(n / wo) / Math.log(Ki / wo);
}
function Xd(n) {
  return Math.round(wo * (Ki / wo) ** (n / 100));
}
function lm() {
  const n = Number(localStorage.getItem(Kd));
  return n >= wo && n <= Ki ? n : Ys;
}
function im(n) {
  return localStorage.setItem(Kd, String(n)), n;
}
var cm = /* @__PURE__ */ E('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), um = /* @__PURE__ */ E('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Dc(n, t) {
  jt(t, !0);
  const a = (p, v = Qt, w = Qt, k = Qt, _ = Qt, m = Qt, x = Qt, S = Qt, T = Qt) => {
    const R = /* @__PURE__ */ q(() => fo(t.size, v()));
    var C = cm(), A = f(C), z = f(A);
    N(() => {
      ve(C, "title", k()), ve(C, "aria-label", w()), ve(C, "aria-disabled", e(R) === null), ve(z, "x", _()), ve(z, "y", m()), ve(z, "width", x()), ve(z, "height", S()), ve(z, "rx", T());
    }), X("click", C, () => e(R) !== null && t.onzoom(e(R))), b(p, C);
  }, r = /* @__PURE__ */ q(() => Gd(t.size));
  function s(p) {
    const v = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[p.key];
    if (!v) return;
    p.preventDefault();
    const w = fo(t.size, v, Yi);
    w !== null && t.onzoom(w);
  }
  var o = um(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = h(l, 2);
  let c;
  var u = h(f(i), 6), d = h(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), N(
    (p) => {
      c = Jt(i, "", c, { "--at": e(r) / 100 }), ve(u, "aria-valuetext", `${p ?? ""} pixels tall`), vr(u, e(r));
    },
    [() => Os(t.size)]
  ), X("keydown", u, s), X("input", u, (p) => t.onzoom(Xd(p.currentTarget.valueAsNumber))), b(n, o), Ft();
}
Bt(["click", "keydown", "input"]);
var dm = /* @__PURE__ */ E('<span class="badge"> </span>'), fm = /* @__PURE__ */ E("Filters<!>", 1), hm = /* @__PURE__ */ E('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), vm = /* @__PURE__ */ E('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), pm = /* @__PURE__ */ E('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), gm = /* @__PURE__ */ E('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), mm = /* @__PURE__ */ E('<button class="link svelte-zne36e">Clear all</button>'), wm = /* @__PURE__ */ E("<div><!> <!></div>"), _m = /* @__PURE__ */ E('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), bm = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), ym = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), xm = /* @__PURE__ */ E('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), km = /* @__PURE__ */ E('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Sm = /* @__PURE__ */ E('<button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Accounts</span></button>', 1), Mm = /* @__PURE__ */ E('<!> <button class="item" data-item=""><span class="name">Sign out</span></button>', 1), Em = /* @__PURE__ */ E('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), Tm = /* @__PURE__ */ E('<div class="sorts svelte-zne36e" data-col=""><!></div>'), Am = /* @__PURE__ */ E('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Rm = /* @__PURE__ */ E("<button>Stack these</button>"), Pm = /* @__PURE__ */ E('<button class="menu go"> </button>'), zm = /* @__PURE__ */ E('<span class="in svelte-zne36e"> </span>'), Om = /* @__PURE__ */ E('<button><span class="name svelte-zne36e"> </span> <!></button>'), Cm = /* @__PURE__ */ E('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 5l4-4 4 4"></path></svg></button>'), Lm = /* @__PURE__ */ E('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Nm = /* @__PURE__ */ E('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Im = /* @__PURE__ */ E('<div class="glass foot lifts selected svelte-zne36e"><!></div> <!>', 1), Dm = /* @__PURE__ */ E('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function jm(n, t) {
  jt(t, !0);
  const a = (Ce, ht = Qt, It) => {
    let Pt = /* @__PURE__ */ bo(() => bi(It?.(), !1));
    var yt = hm();
    let Xt;
    var Se = f(yt);
    {
      var Ee = (rt) => {
        var ot = fn();
        N(() => L(ot, e(Ve))), b(rt, ot);
      }, Le = (rt) => {
        var ot = fn("Style");
        b(rt, ot);
      }, Ge = (rt) => {
        var ot = fm(), Ht = h(Xe(ot));
        {
          var Ut = (Tt) => {
            var Ot = dm(), Mt = f(Ot);
            N(() => L(Mt, e(Z))), b(Tt, Ot);
          };
          K(Ht, (Tt) => {
            e(Z) && Tt(Ut);
          });
        }
        b(rt, ot);
      }, $e = (rt) => {
        var ot = fn();
        N(() => L(ot, i().on ? "Stacks" : "Stacks off")), b(rt, ot);
      };
      K(Se, (rt) => {
        ht() === "sort" ? rt(Ee) : ht() === "mix" ? rt(Le, 1) : ht() === "filters" ? rt(Ge, 2) : rt($e, -1);
      });
    }
    N(() => {
      Xt = Ye(yt, 1, "menu svelte-zne36e", null, Xt, { open: e(Y) === ht(), on: e(Pt) }), ve(yt, "aria-expanded", e(Y) === ht());
    }), X("click", yt, (rt) => Qe(ht(), rt)), b(Ce, yt);
  };
  let r = se(t, "facets", 3, null), s = se(t, "filters", 19, () => ({})), o = se(t, "sort", 3, "newest"), l = se(t, "dates", 3, null), i = se(t, "stacking", 19, () => ({ on: !1, level: null })), c = se(t, "total", 3, null), u = se(t, "tiles", 3, null), d = se(t, "stacked", 3, null), p = se(t, "loading", 3, !1), v = se(t, "day", 3, null), w = se(t, "selecting", 3, !1), k = se(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), _ = se(t, "onfilter", 3, () => {
  }), m = se(t, "onsort", 3, () => {
  }), x = se(t, "mixes", 3, null), S = se(t, "mix", 19, () => ({})), T = se(t, "onmix", 3, () => {
  }), R = se(t, "ondates", 3, () => {
  }), C = se(t, "onstack", 3, () => {
  }), A = se(t, "onzoom", 3, () => {
  }), z = se(t, "onclear", 3, () => {
  }), j = se(t, "onday", 3, () => {
  }), I = se(t, "onleaveday", 3, () => {
  }), M = se(t, "onselecting", 3, () => {
  }), D = se(t, "oncopy", 3, () => {
  }), H = se(t, "ondeselect", 3, () => {
  }), G = se(t, "onstackthese", 3, null), B = se(t, "ontakeout", 3, null), ae = se(t, "seeingOut", 3, !1), ie = se(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), $ = se(t, "onnot", 3, () => {
  }), ee = se(t, "fixing", 3, !1), de = se(t, "ontriage", 3, () => {
  }), W = se(t, "onsignout", 3, null), Y = /* @__PURE__ */ V(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more" | "who"
  ), te = /* @__PURE__ */ V(null), Q = /* @__PURE__ */ V(0), ye = /* @__PURE__ */ V(null);
  const xe = /* @__PURE__ */ q(() => u() ?? c()), ue = /* @__PURE__ */ q(() => i().on ? d() ?? 0 : 0), he = /* @__PURE__ */ q(() => Ld(r(), s())), ke = /* @__PURE__ */ q(() => r()?.sorts ?? []), Ve = /* @__PURE__ */ q(() => e(ke).find((Ce) => Ce.value === o())?.label ?? o()), Z = /* @__PURE__ */ q(() => Object.values(s()).reduce((Ce, ht) => Ce + ht.length, 0)), me = /* @__PURE__ */ q(() => Nd(e(he), s()));
  function ce(Ce) {
    _()(Ce.dimension, s()[Ce.dimension].filter((ht) => ht !== Ce.value));
  }
  let ge = /* @__PURE__ */ V(!1);
  const Je = /* @__PURE__ */ q(() => e(Y) === "filters" ? e(ge) : e(me).length > 0), tt = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, He = /* @__PURE__ */ q(() => Math.min(tt[e(Y)] ?? 0, e(Q))), Ne = /* @__PURE__ */ q(() => Math.max(0, Math.min((e(ye)?.offsetLeft ?? 0) - 13, e(Q) - e(He))));
  function Qe(Ce, ht) {
    g(ye, ht.currentTarget, !0), g(ge, e(me).length > 0), g(Y, e(Y) === Ce ? "" : Ce, !0);
  }
  function Te() {
    g(Y, ""), e(ye)?.focus({ preventScroll: !0 });
  }
  function Ke(Ce) {
    Ce.key === "Escape" && e(Y) && Te();
  }
  let lt = /* @__PURE__ */ V(
    0
    // of the button the list of who is selected stands over
  );
  function _t(Ce) {
    const { left: ht, width: It } = Ce.currentTarget.getBoundingClientRect();
    g(lt, ht + It / 2), Qe("who", Ce);
  }
  function Ie(Ce) {
    g(Y, ""), $()(Ce);
  }
  function Ze(Ce) {
    e(Y) && !Ce.target.closest(".popover, [aria-haspopup]") && g(Y, "");
  }
  function pe(Ce) {
    e(Y) && !Ce.target.closest(".popover, [aria-haspopup]") && g(Y, "");
  }
  zt(() => {
    v()?.day, g(Y, "");
  }), bn(() => {
    const Ce = new ResizeObserver(([ht]) => {
      const It = Math.round(ht.borderBoxSize?.[0]?.blockSize ?? ht.contentRect.height);
      document.documentElement.style.setProperty("--header-h", It + "px");
    });
    return Ce.observe(e(te)), () => {
      Ce.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var _e = Dm();
  Ct("keydown", _n, Ke), Ct("pointerdown", _n, Ze), Ct("focusin", _n, pe);
  var Re = Xe(_e), qe = f(Re), nt = f(qe);
  let wt;
  var Et = f(nt), le = f(Et), ne = f(le), Ae = h(le, 2), De = f(Ae), it = h(Ae, 2);
  {
    var bt = (Ce) => {
      var ht = vm(), It = h(Xe(ht), 2), Pt = f(It), yt = h(It, 2), Xt = f(yt);
      N(
        (Se) => {
          L(Pt, Se), L(Xt, e(ue) === 1 ? "stack" : "stacks");
        },
        [() => ft(e(ue))]
      ), b(Ce, ht);
    };
    K(it, (Ce) => {
      e(ue) && Ce(bt);
    });
  }
  Rn(nt, (Ce) => Pn?.(Ce));
  var Fe = h(qe, 2), Oe = f(Fe);
  let ct;
  var vt = f(Oe);
  {
    var kt = (Ce) => {
      var ht = pm(), It = Xe(ht), Pt = f(It), yt = h(It, 2), Xt = f(yt), Se = h(Xt, 2), Ee = f(Se), Le = h(Se, 2), Ge = h(yt, 2), $e = f(Ge);
      a($e, () => "stacks", () => !i().on);
      var rt = h($e, 2);
      Dc(rt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return A();
        }
      });
      var ot = h(rt, 2);
      ai(ot, {}), N(
        (Ht, Ut, Tt) => {
          ve(Xt, "title", Ht), Xt.disabled = !v().previous, L(Ee, Ut), ve(Le, "title", Tt), Le.disabled = !v().next;
        },
        [
          () => v().previous ? mr(v().previous) : "No earlier photos",
          () => mr(v().day),
          () => v().next ? mr(v().next) : "No later photos"
        ]
      ), X("click", Pt, () => I()()), X("click", Xt, () => j()(v().previous)), X("click", Le, () => j()(v().next)), b(Ce, ht);
    }, pt = (Ce) => {
      var ht = _m(), It = Xe(ht), Pt = f(It);
      a(Pt, () => "sort");
      var yt = h(Pt, 2);
      {
        var Xt = (Mt) => {
          {
            let Rt = /* @__PURE__ */ q(() => jd(S()));
            a(Mt, () => "mix", () => e(Rt));
          }
        };
        K(yt, (Mt) => {
          x() && Mt(Xt);
        });
      }
      var Se = h(yt, 2);
      a(Se, () => "filters", () => e(Z) > 0);
      var Ee = h(Se, 2);
      a(Ee, () => "stacks", () => !i().on);
      var Le = h(Ee, 2);
      let Ge;
      var $e = h(Le, 2);
      {
        var rt = (Mt) => {
          var Rt = wm();
          let vn;
          var zn = f(Rt);
          xt(zn, 17, () => e(me), (hn) => hn.dimension + " " + hn.value, (hn, Wt) => {
            var cn = gm(), Sa = f(cn), un = f(Sa);
            N(() => {
              ve(cn, "title", `${e(Wt).title ?? ""}: ${e(Wt).label ?? ""}`), ve(cn, "aria-label", `Remove ${e(Wt).title ?? ""}: ${e(Wt).label ?? ""}`), L(un, e(Wt).label);
            }), X("click", cn, () => ce(e(Wt))), b(hn, cn);
          });
          var kn = h(zn, 2);
          {
            var Nn = (hn) => {
              var Wt = mm();
              X("click", Wt, () => z()()), b(hn, Wt);
            };
            K(kn, (hn) => {
              e(me).length > 1 && hn(Nn);
            });
          }
          N(() => vn = Ye(Rt, 1, "chips svelte-zne36e", null, vn, { waiting: !e(Je) })), b(Mt, Rt);
        };
        K($e, (Mt) => {
          (e(me).length || e(Je)) && Mt(rt);
        });
      }
      var ot = h(It, 2), Ht = f(ot);
      Dc(Ht, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return A();
        }
      });
      var Ut = h(Ht, 2);
      ai(Ut, {});
      var Tt = h(Ut, 2);
      let Ot;
      N(() => {
        Ge = Ye(Le, 1, "menu svelte-zne36e", null, Ge, { on: w() }), ve(Le, "aria-checked", w()), Ot = Ye(Tt, 1, "menu round svelte-zne36e", null, Ot, { open: e(Y) === "more" }), ve(Tt, "aria-expanded", e(Y) === "more");
      }), X("click", Le, () => M()(!w())), X("click", Tt, (Mt) => Qe("more", Mt)), b(Ce, ht);
    };
    K(vt, (Ce) => {
      v() ? Ce(kt) : Ce(pt, -1);
    });
  }
  Rn(Oe, (Ce) => Pn?.(Ce));
  var J = h(Oe, 2);
  {
    var be = (Ce) => {
      to(Ce, {
        label: "Sort",
        get left() {
          return e(Ne);
        },
        get width() {
          return e(He);
        },
        children: (ht, It) => {
          var Pt = km(), yt = Xe(Pt);
          xt(yt, 23, () => e(ke), (Ee) => Ee.value, (Ee, Le, Ge) => {
            var $e = bm();
            let rt;
            var ot = f($e), Ht = f(ot);
            N(() => {
              rt = Ye($e, 1, "item svelte-zne36e", null, rt, {
                pair: e(Ge) > 0 && e(Ge) % 2 === 0,
                on: e(Le).value === o()
              }), ve($e, "aria-checked", e(Le).value === o()), ve($e, "data-current", e(Le).value === o()), L(Ht, e(Le).label);
            }), X("click", $e, () => {
              m()(e(Le).value), Te();
            }), b(Ee, $e);
          });
          var Xt = h(yt, 2);
          {
            var Se = (Ee) => {
              var Le = xm(), Ge = h(f(Le), 2);
              xt(Ge, 21, () => Di, ($e) => $e.value, ($e, rt) => {
                var ot = ym();
                let Ht;
                var Ut = f(ot);
                N(() => {
                  Ht = Ye(ot, 1, "segment", null, Ht, { on: e(rt).value === l() }), ve(ot, "aria-checked", e(rt).value === l()), L(Ut, e(rt).label);
                }), X("click", ot, () => R()(e(rt).value)), b($e, ot);
              }), b(Ee, Le);
            };
            K(Xt, (Ee) => {
              l() !== null && Ee(Se);
            });
          }
          b(ht, Pt);
        },
        $$slots: { default: !0 }
      });
    }, Be = (Ce) => {
      to(Ce, {
        label: "Style",
        get left() {
          return e(Ne);
        },
        get width() {
          return e(He);
        },
        children: (ht, It) => {
          Fd(ht, {
            get groups() {
              return x();
            },
            get mix() {
              return S();
            },
            get onmix() {
              return T();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, et = (Ce) => {
      to(Ce, {
        label: "Filters",
        get left() {
          return e(Ne);
        },
        get width() {
          return e(He);
        },
        children: (ht, It) => {
          Id(ht, {
            get dimensions() {
              return e(he);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return _();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, gt = (Ce) => {
      to(Ce, {
        label: "Stacks",
        get left() {
          return e(Ne);
        },
        get width() {
          return e(He);
        },
        children: (ht, It) => {
          {
            let Pt = /* @__PURE__ */ q(() => r()?.stacking), yt = /* @__PURE__ */ q(() => !p() && c() !== null && c() === u());
            Bd(ht, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(Pt);
              },
              get selected() {
                return k();
              },
              get none() {
                return e(yt);
              },
              get onstack() {
                return C();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, mt = (Ce) => {
      to(Ce, {
        label: "More",
        get left() {
          return e(Ne);
        },
        get width() {
          return e(He);
        },
        children: (ht, It) => {
          var Pt = Tm(), yt = f(Pt);
          {
            var Xt = (Ee) => {
              var Le = Mm(), Ge = Xe(Le);
              {
                var $e = (ot) => {
                  var Ht = Sm(), Ut = Xe(Ht), Tt = h(Ut, 2);
                  X("click", Ut, () => location.assign("/people")), X("click", Tt, () => location.assign("/accounts")), b(ot, Ht);
                };
                K(Ge, (ot) => {
                  ls && ot($e);
                });
              }
              var rt = h(Ge, 2);
              X("click", rt, () => W()()), b(Ee, Le);
            }, Se = (Ee) => {
              var Le = Em(), Ge = Xe(Le), $e = h(Ge, 2), rt = h($e, 2), ot = h(rt, 2);
              X("click", Ge, () => location.assign("/add")), X("click", $e, () => location.assign("/people")), X("click", rt, () => de()()), X("click", ot, () => location.assign("/out")), b(Ee, Le);
            };
            K(yt, (Ee) => {
              W() ? Ee(Xt) : Ee(Se, -1);
            });
          }
          b(ht, Pt);
        },
        $$slots: { default: !0 }
      });
    };
    K(J, (Ce) => {
      e(Y) === "sort" ? Ce(be) : e(Y) === "mix" && x() ? Ce(Be, 1) : e(Y) === "filters" ? Ce(et, 2) : e(Y) === "stacks" ? Ce(gt, 3) : e(Y) === "more" && Ce(mt, 4);
    });
  }
  Gn(Re, (Ce) => g(te, Ce), () => e(te));
  var ut = h(Re, 2);
  {
    var At = (Ce) => {
      var ht = Im(), It = Xe(ht), Pt = f(It);
      {
        var yt = (Le) => {
          var Ge = Lm(), $e = Xe(Ge), rt = f($e), ot = f(rt), Ht = h(rt, 2), Ut = f(Ht), Tt = h(Ht, 2);
          {
            var Ot = (un) => {
              var $t = Am(), en = h(Xe($t), 2), aa = f(en), ra = h(en, 2), yn = f(ra);
              N(
                (ua) => {
                  L(aa, ua), L(yn, k().stacks === 1 ? "stack" : "stacks");
                },
                [() => ft(k().stacks)]
              ), b(un, $t);
            };
            K(Tt, (un) => {
              k().stacks && un(Ot);
            });
          }
          var Mt = h($e, 2);
          {
            var Rt = (un) => {
              var $t = Rm();
              let en;
              N(() => {
                en = Ye($t, 1, "menu", null, en, { go: !ie().theirs }), $t.disabled = ee();
              }), X("click", $t, () => G()()), b(un, $t);
            };
            K(Mt, (un) => {
              G() && un(Rt);
            });
          }
          var vn = h(Mt, 2);
          {
            var zn = (un) => {
              var $t = Pm(), en = f($t);
              N(() => {
                $t.disabled = ee(), L(en, ae() ? "Put back" : "Take out");
              }), X("click", $t, () => B()()), b(un, $t);
            };
            K(vn, (un) => {
              B() && un(zn);
            });
          }
          var kn = h(vn, 2);
          {
            var Nn = (un) => {
              const $t = /* @__PURE__ */ q(() => {
                const { name: Xn, photos: je } = ie().one;
                return { name: Xn, photos: je };
              });
              var en = Om();
              let aa;
              var ra = f(en), yn = f(ra), ua = h(ra, 2);
              {
                var ar = (Xn) => {
                  var je = zm(), wa = f(je);
                  N((jr) => L(wa, `in ${jr ?? ""}`), [() => ft(e($t).photos)]), b(Xn, je);
                };
                K(ua, (Xn) => {
                  e($t).photos < k().photos && Xn(ar);
                });
              }
              N(() => {
                aa = Ye(en, 1, "menu not svelte-zne36e", null, aa, { go: ie().theirs }), en.disabled = ee(), ve(en, "title", `${e($t).name ?? ""} is in none of the selected photos`), L(yn, `Not ${e($t).name ?? ""}`);
              }), X("click", en, () => Ie(ie().one)), b(un, en);
            };
            K(kn, (un) => {
              ie().one && un(Nn);
            });
          }
          var hn = h(kn, 2);
          {
            var Wt = (un) => {
              var $t = Cm();
              let en;
              var aa = f($t);
              {
                var ra = (yn) => {
                  var ua = fn("Wrong person");
                  b(yn, ua);
                };
                K(aa, (yn) => {
                  ie().one || yn(ra);
                });
              }
              N(() => {
                en = Ye($t, 1, "menu svelte-zne36e", null, en, { round: ie().one, open: e(Y) === "who" }), $t.disabled = ee(), ve($t, "aria-label", ie().one ? "Somebody else who is not in these" : null), ve($t, "aria-expanded", e(Y) === "who");
              }), X("click", $t, _t), b(un, $t);
            };
            K(hn, (un) => {
              ie().all.length > 1 && un(Wt);
            });
          }
          var cn = h(hn, 2), Sa = h(cn, 2);
          N(
            (un) => {
              L(ot, un), L(Ut, k().photos === 1 ? "photo" : "photos");
            },
            [() => ft(k().photos)]
          ), X("click", cn, () => D()()), X("click", Sa, () => H()()), b(Le, Ge);
        }, Xt = (Le) => {
          var Ge = Nm(), $e = h(Xe(Ge), 2);
          X("click", $e, () => M()(!1)), b(Le, Ge);
        };
        K(Pt, (Le) => {
          k().photos ? Le(yt) : Le(Xt, -1);
        });
      }
      Rn(It, (Le) => Pn?.(Le));
      var Se = h(It, 2);
      {
        var Ee = (Le) => {
          D1(Le, {
            get x() {
              return e(lt);
            },
            get people() {
              return ie().all;
            },
            get disabled() {
              return ee();
            },
            onnot: Ie
          });
        };
        K(Se, (Le) => {
          e(Y) === "who" && ie().all.length && Le(Ee);
        });
      }
      ka(1, It, () => Fs, () => ({ duration: 180 })), ka(2, It, () => Fs, () => ({ duration: 120 })), b(Ce, ht);
    };
    K(ut, (Ce) => {
      w() && !v() && Ce(At);
    });
  }
  N(
    (Ce) => {
      wt = Ye(nt, 1, "glass lifts tally svelte-zne36e", null, wt, { paired: i().on, loading: p() }), ve(nt, "aria-busy", p()), L(ne, Ce), L(De, e(xe) === 1 ? "photo" : "photos"), ct = Ye(Oe, 1, "glass lifts bar svelte-zne36e", null, ct, { chipped: e(Je) });
    },
    [() => e(xe) === null ? "…" : ft(e(xe))]
  ), Ir(Fe, "clientWidth", (Ce) => g(Q, Ce)), b(n, _e), Ft();
}
Bt(["click"]);
function Fm(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function Bm(n, { delay: t = 0, duration: a = 400, easing: r = Fm, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (x) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${x[0].toUpperCase()}${x.slice(1)}`
    )
  ), p = parseFloat(o[`padding${d[0]}`]), v = parseFloat(o[`padding${d[1]}`]), w = parseFloat(o[`margin${d[0]}`]), k = parseFloat(o[`margin${d[1]}`]), _ = parseFloat(
    o[`border${d[0]}Width`]
  ), m = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (x) => `overflow: hidden;opacity: ${Math.min(x * 20, 1) * l};${i}: ${x * c}px;padding-${u[0]}: ${x * p}px;padding-${u[1]}: ${x * v}px;margin-${u[0]}: ${x * w}px;margin-${u[1]}: ${x * k}px;border-${u[0]}-width: ${x * _}px;border-${u[1]}-width: ${x * m}px;min-${i}: 0`
  };
}
var Hm = /* @__PURE__ */ Zn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function is(n, t) {
  const a = {
    sort: "M7 5v14M7 19l-3.2-3.2M7 19l3.2-3.2M17 19V5M17 5l-3.2 3.2M17 5l3.2 3.2",
    filter: "M4 7h16M7 12h10M10 17h4",
    mix: "M4 7h8M16.5 7H20M4 17h3.5M12 17h8M14.2 4.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM9.8 14.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4z",
    stacks: "M7.5 4.5h9M5.8 8h12.4M6 11.5h12a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4.5a2 2 0 0 1 2-2z",
    select: "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17zM8.3 12.3l2.6 2.6 4.9-5.3",
    person: "M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4.8 20a7.2 7.2 0 0 1 14.4 0",
    close: "M6 6l12 12M18 6 6 18",
    back: "M14.5 5 7.5 12l7 7",
    next: "M9.5 5l7 7-7 7",
    moon: "M19.5 14.2A8 8 0 1 1 9.8 4.5a6.4 6.4 0 0 0 9.7 9.7z",
    sun: "M12 7.8a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4zM12 2.8v1.8M12 19.4v1.8M2.8 12h1.8M19.4 12h1.8M5.5 5.5l1.3 1.3M17.2 17.2l1.3 1.3M5.5 18.5l1.3-1.3M17.2 6.8l1.3-1.3",
    out: "M10.2 4.5H7a2.2 2.2 0 0 0-2.2 2.2v10.6A2.2 2.2 0 0 0 7 19.5h3.2M15.2 8l4 4-4 4M19 12h-8.8",
    keep: "M8.5 3.5h7a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2zM12 8v6.4M12 14.4l-2.4-2.4M12 14.4l2.4-2.4",
    zoom: "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.3 15.3 20 20M10.5 7.9v5.2M7.9 10.5h5.2",
    smaller: "M9.1 8.9h5.8a1.6 1.6 0 0 1 1.6 1.6v3a1.6 1.6 0 0 1-1.6 1.6H9.1a1.6 1.6 0 0 1-1.6-1.6v-3a1.6 1.6 0 0 1 1.6-1.6z",
    larger: "M5.6 5.9h12.8a2.6 2.6 0 0 1 2.6 2.6v7a2.6 2.6 0 0 1-2.6 2.6H5.6A2.6 2.6 0 0 1 3 15.5v-7a2.6 2.6 0 0 1 2.6-2.6z"
  };
  var r = Hm(), s = f(r);
  N(() => ve(s, "d", a[t.name])), b(n, r);
}
var qm = /* @__PURE__ */ E('<span class="n"> </span>'), Um = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), Wm = /* @__PURE__ */ E('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), Ym = /* @__PURE__ */ E('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), Km = /* @__PURE__ */ E('<button class="item own svelte-1rx2grp" data-item=""><span class="name">Let this app update itself<small class="svelte-1rx2grp">Android asks you to allow it, once</small></span></button>'), Gm = /* @__PURE__ */ E('<p class="quiet svelte-1rx2grp">A newer version of this app installs itself a while after you close it.</p>'), Xm = /* @__PURE__ */ E('<p class="quiet svelte-1rx2grp">There is a newer version of this app. Open this site in Chrome to get it, and install it over this one.</p>'), Vm = /* @__PURE__ */ E('<a class="item own svelte-1rx2grp" href="/app" download="" data-item=""><span class="name">Get the Android app<small class="svelte-1rx2grp">It brings photos in with the app closed</small></span></a>'), Jm = /* @__PURE__ */ E('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <!> <p class="quiet svelte-1rx2grp"> </p></div>');
function Zm(n, t) {
  jt(t, !0), bn(() => t.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Large photos", "Full screen as well"],
    [vl]: ["Everything", "Zoomed all the way in as well"]
  }, r = /* @__PURE__ */ q(() => [
    {
      edge: 0,
      name: "Nothing",
      hint: "Photos load as you look at them"
    },
    ...(t.keeping.offers ?? []).map((T) => {
      const [R, C] = a[T.edge] ?? [`Up to ${T.edge} pixels`, "To zoom in further"];
      return { ...T, name: R, hint: C };
    })
  ]), s = /* @__PURE__ */ q(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), o = /* @__PURE__ */ q(() => `${na(t.keeping.done)} of ${na(t.keeping.total)}`), l = /* @__PURE__ */ q(() => t.keeping.closed ? "This goes on with the app closed." : "Leave this open until it is done."), i = /* @__PURE__ */ q(() => ({
    working: t.keeping.total ? `${e(o)}. ${e(l)}` : "Starting…",
    sealing: `Encrypting the photos already here: ${e(o)}. ${e(l)}`,
    wifi: `${t.keeping.total ? `${e(o)}. ` : ""}Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: `This phone is full${t.keeping.total ? `, with ${e(o)} here` : ""}. Choose a smaller size to free some space.`,
    kept: t.keeping.closed ? "All here. New photos are added on Wi-Fi." : "All here. New photos are added when you open the app."
  })[t.keeping.state] ?? "");
  var c = Jm(), u = f(c);
  xt(u, 21, () => e(r), (T) => T.edge, (T, R) => {
    var C = Um();
    let A;
    var z = f(C), j = f(z), I = h(j), M = f(I), D = h(z, 2);
    {
      var H = (G) => {
        var B = qm(), ae = f(B);
        N((ie) => L(ae, ie), [() => na(e(R).bytes)]), b(G, B);
      };
      K(D, (G) => {
        e(R).bytes && G(H);
      });
    }
    N(() => {
      A = Ye(C, 1, "item svelte-1rx2grp", null, A, { on: e(R).edge === t.keeping.level }), ve(C, "aria-checked", e(R).edge === t.keeping.level), L(j, e(R).name), L(M, e(R).hint);
    }), X("click", C, () => e(R).edge !== t.keeping.level && t.onkeep(e(R).edge)), b(T, C);
  });
  var d = h(u, 2);
  {
    var p = (T) => {
      var R = Ym(), C = f(R);
      {
        var A = (I) => {
          var M = Wm(), D = f(M);
          let H;
          N(() => H = Jt(D, "", H, { width: `${e(s) * 100}%` })), b(I, M);
        };
        K(C, (I) => {
          t.keeping.state !== "kept" && t.keeping.state !== "full" && I(A);
        });
      }
      var z = h(C, 2), j = f(z);
      N(() => L(j, e(i))), b(T, R);
    };
    K(d, (T) => {
      t.keeping.level && e(i) && T(p);
    });
  }
  var v = h(d, 2);
  {
    var w = (T) => {
      var R = Km();
      X("click", R, () => t.onallow()), b(T, R);
    }, k = (T) => {
      var R = Gm();
      b(T, R);
    }, _ = (T) => {
      var R = Xm();
      b(T, R);
    }, m = (T) => {
      var R = Vm();
      b(T, R);
    };
    K(v, (T) => {
      t.keeping.updates === !1 ? T(w) : t.keeping.app && t.keeping.updates ? T(k, 1) : t.keeping.app && t.keeping.closed ? T(_, 2) : t.keeping.app && T(m, 3);
    });
  }
  var x = h(v, 2), S = f(x);
  N(() => L(S, `${t.keeping.sealed ? "Kept photos are encrypted, and open" : "Kept photos open"} without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.`)), b(n, c), Ft();
}
Bt(["click"]);
var Qm = /* @__PURE__ */ E('<div role="dialog" tabindex="-1"><!></div>');
function Jr(n, t) {
  jt(t, !0);
  let a = se(t, "slim", 3, !1), r = /* @__PURE__ */ V(null);
  bn(() => e(r).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${t.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (p) => {
        const v = (1 - p) ** 3;
        return `opacity: ${Math.min(1, p * 1.6)}; transform: translateY(${10 * v}px) scale(${1 - 0.1 * v})`;
      }
    };
  }
  var o = Qm();
  let l;
  var i = f(o);
  Mo(i, () => t.children), Gn(o, (c) => g(r, c), () => e(r)), Rn(o, (c) => Pn?.(c)), N(() => {
    l = Ye(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ve(o, "aria-label", t.label);
  }), X("keydown", o, function(...c) {
    ml?.apply(this, c);
  }), ka(1, o, () => s, () => ({ duration: 240 })), ka(2, o, () => s, () => ({ duration: 120 })), b(n, o), Ft();
}
Bt(["keydown"]);
var $m = /* @__PURE__ */ E('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function e0(n, t) {
  jt(t, !0);
  let a = /* @__PURE__ */ V(!1);
  const r = /* @__PURE__ */ q(() => Gd(t.size) / 100);
  function s(_) {
    const m = fo(t.size, _);
    m !== null && t.onzoom(m);
  }
  function o(_) {
    const m = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[_.key];
    m && (_.preventDefault(), _.stopPropagation(), s(m));
  }
  var l = $m();
  let i, c;
  var u = f(l), d = f(u);
  is(d, { name: "smaller" });
  var p = h(u, 2), v = h(f(p), 4), w = h(p, 2), k = f(w);
  is(k, { name: "larger" }), N(
    (_, m) => {
      i = Ye(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Jt(l, "", c, { "--at": e(r) }), u.disabled = _, ve(v, "aria-valuetext", `${t.size ?? ""} pixels tall`), vr(v, e(r) * 100), w.disabled = m;
    },
    [
      () => fo(t.size, -1) === null,
      () => fo(t.size, 1) === null
    ]
  ), X("click", u, () => s(-1)), X("input", v, (_) => t.onzoom(Xd(_.currentTarget.valueAsNumber))), X("keydown", v, o), X("pointerdown", v, () => g(a, !0)), X("pointerup", v, () => g(a, !1)), Ct("pointercancel", v, () => g(a, !1)), X("change", v, () => g(a, !1)), X("click", w, () => s(1)), b(n, l), Ft();
}
Bt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const bs = (n, t = Qt, a = Qt, r = Qt, s) => {
  let o = /* @__PURE__ */ bo(() => bi(s?.(), !1));
  var l = a0(), i = f(l);
  is(i, {
    get name() {
      return t();
    }
  }), N(() => {
    ve(l, "aria-label", a()), l.disabled = e(o);
  }), X("click", l, function(...c) {
    r()?.apply(this, c);
  }), b(n, l);
}, jc = (n, t = Qt, a = Qt, r = Qt, s = Qt) => {
  var o = o0();
  xt(o, 21, a, (l) => l.value, (l, i) => {
    var c = s0();
    let u;
    var d = f(c);
    N(() => {
      u = Ye(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), ve(c, "aria-checked", e(i).value === r()), L(d, e(i).label);
    }), X("click", c, () => s()(e(i).value)), b(l, c);
  }), N(() => ve(o, "aria-label", t())), b(n, o);
};
var t0 = /* @__PURE__ */ E('<span class="badge svelte-cmxzsd"> </span>'), n0 = /* @__PURE__ */ E('<button aria-haspopup="dialog"><!> <!></button>'), a0 = /* @__PURE__ */ E('<button class="tool svelte-cmxzsd"><!></button>'), r0 = /* @__PURE__ */ E("<!> <!> <!>", 1), s0 = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), o0 = /* @__PURE__ */ E('<div class="segments" role="radiogroup" data-row=""></div>'), l0 = /* @__PURE__ */ E('<button aria-label="People"><!></button>'), i0 = /* @__PURE__ */ E('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), c0 = /* @__PURE__ */ E('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), u0 = /* @__PURE__ */ E('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), d0 = /* @__PURE__ */ E('<div class="chips svelte-cmxzsd"></div>'), f0 = /* @__PURE__ */ E('<small class="svelte-cmxzsd"> </small>'), h0 = /* @__PURE__ */ E('<strong class="svelte-cmxzsd"> </strong> <!>', 1), v0 = /* @__PURE__ */ E('<strong class="svelte-cmxzsd">Tap photos</strong>'), p0 = /* @__PURE__ */ E('<button class="word go svelte-cmxzsd">Stack</button>'), g0 = /* @__PURE__ */ E('<button class="word go svelte-cmxzsd"> </button>'), m0 = /* @__PURE__ */ E('<!> <button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), w0 = /* @__PURE__ */ E('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), _0 = /* @__PURE__ */ E("<!> <!> <!> <!>", 1), b0 = /* @__PURE__ */ E("<!> <!> <!> <!> <!>", 1), y0 = /* @__PURE__ */ E('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), x0 = /* @__PURE__ */ E('<button class="clear svelte-cmxzsd">Accounts</button>'), k0 = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), S0 = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), M0 = /* @__PURE__ */ E('<section class="svelte-cmxzsd"><!></section>'), E0 = /* @__PURE__ */ E('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), T0 = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), A0 = /* @__PURE__ */ E('<div class="styles svelte-cmxzsd"><!></div>'), R0 = /* @__PURE__ */ E('<div class="stacks svelte-cmxzsd"><!></div>'), P0 = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), z0 = /* @__PURE__ */ E('<header><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function O0(n, t) {
  jt(t, !0);
  const a = (Se, Ee = Qt, Le = Qt, Ge = Qt, $e) => {
    let rt = /* @__PURE__ */ bo(() => bi($e?.(), 0));
    var ot = n0();
    let Ht;
    var Ut = f(ot);
    is(Ut, {
      get name() {
        return Le();
      }
    });
    var Tt = h(Ut, 2);
    {
      var Ot = (Mt) => {
        var Rt = t0(), vn = f(Rt);
        N(() => L(vn, e(rt))), b(Mt, Rt);
      };
      K(Tt, (Mt) => {
        e(rt) && Mt(Ot);
      });
    }
    N(() => {
      Ht = Ye(ot, 1, "tool svelte-cmxzsd", null, Ht, { on: e(xe) === Ee() }), ve(ot, "aria-label", Ge()), ve(ot, "aria-expanded", e(xe) === Ee());
    }), X("click", ot, (Mt) => Ie(Ee(), Mt)), b(Se, ot);
  }, r = (Se) => {
    var Ee = r0(), Le = Xe(Ee);
    a(Le, () => "stacks", () => "stacks", () => "Stacks");
    var Ge = h(Le, 2);
    a(Ge, () => "zoom", () => "zoom", () => "Zoom");
    var $e = h(Ge, 2);
    bs($e, () => e(Ve) === "dark" ? "sun" : "moon", () => e(Ve) === "dark" ? "White background" : "Black background", () => () => g(Ve, Ci(e(Ve) === "dark" ? "light" : "dark"), !0)), b(Se, Ee);
  };
  let s = se(t, "facets", 3, null), o = se(t, "filters", 19, () => ({})), l = se(t, "sort", 3, "newest"), i = se(t, "dates", 3, null), c = se(t, "stacking", 19, () => ({ on: !1, level: null })), u = se(t, "total", 3, null), d = se(t, "tiles", 3, null), p = se(t, "stacked", 3, null), v = se(t, "loading", 3, !1), w = se(t, "day", 3, null), k = se(t, "selecting", 3, !1), _ = se(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = se(t, "onfilter", 3, () => {
  }), x = se(t, "onsort", 3, () => {
  }), S = se(t, "mixes", 3, null), T = se(t, "mix", 19, () => ({})), R = se(t, "onmix", 3, () => {
  }), C = se(t, "ondates", 3, () => {
  }), A = se(t, "onstack", 3, () => {
  }), z = se(t, "onzoom", 3, () => {
  }), j = se(t, "onclear", 3, () => {
  }), I = se(t, "onday", 3, () => {
  }), M = se(t, "onleaveday", 3, () => {
  }), D = se(t, "onselecting", 3, () => {
  }), H = se(t, "oncopy", 3, () => {
  }), G = se(t, "onstackthese", 3, null), B = se(t, "ontakeout", 3, null), ae = se(t, "seeingOut", 3, !1), ie = se(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), $ = se(t, "onnot", 3, () => {
  }), ee = se(t, "fixing", 3, !1), de = se(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), W = se(
    t,
    "onpeople",
    3,
    null
    // the same
  ), Y = se(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), te = se(t, "onkeep", 3, () => {
  }), Q = se(t, "onlookkeep", 3, () => {
  }), ye = se(
    t,
    "onallow",
    3,
    () => {
    }
    // the app is to be let update itself
  ), xe = /* @__PURE__ */ V(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep" | "who"
  ), ue = /* @__PURE__ */ V(0), he = null, ke = /* @__PURE__ */ V(null), Ve = /* @__PURE__ */ V(qt(Oi())), Z = /* @__PURE__ */ V(
    !1
    // the corner's icon has opened into its words
  );
  const me = /* @__PURE__ */ q(() => d() ?? u()), ce = /* @__PURE__ */ q(() => c().on ? p() ?? 0 : 0), ge = /* @__PURE__ */ q(() => Ld(s(), o())), Je = /* @__PURE__ */ q(() => Nd(e(ge), o())), tt = /* @__PURE__ */ q(() => k() && !w()), He = (Se, Ee) => `${ft(Se)} ${Se === 1 ? Ee : Ee + "s"}`, Ne = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Qe = /* @__PURE__ */ q(() => s()?.sorts ?? []), Te = /* @__PURE__ */ q(() => e(Qe).flatMap((Se, Ee) => Ee % 2 ? [] : [
    {
      name: Ne[Se.value] ?? Se.label,
      ways: e(Qe).slice(Ee, Ee + 2)
    }
  ])), Ke = /* @__PURE__ */ q(() => e(Te).find(({ ways: Se }) => Se.some((Ee) => Ee.value === l()))), lt = /* @__PURE__ */ q(() => e(Qe).find((Se) => Se.value === l())?.label ?? "");
  function _t(Se) {
    m()(Se.dimension, o()[Se.dimension].filter((Ee) => Ee !== Se.value));
  }
  function Ie(Se, Ee) {
    he = Ee.currentTarget;
    const { left: Le, width: Ge } = he.getBoundingClientRect();
    g(ue, Le + Ge / 2), g(xe, e(xe) === Se ? "" : Se, !0);
  }
  zt(() => e(xe) ? mo(() => g(xe, "")) : void 0), zt(() => e(tt) && !e(xe) ? mo(() => D()(!1)) : void 0);
  function Ze(Se) {
    Se.key !== "Escape" || !e(xe) || (g(xe, ""), he?.focus({ preventScroll: !0 }));
  }
  function pe() {
    e(Z) && de()(), g(Z, !e(Z));
  }
  zt(() => {
    if (!e(Z)) return;
    const Se = setTimeout(() => g(Z, !1), 5e3);
    return () => clearTimeout(Se);
  });
  function _e(Se) {
    Se.target.closest(".out") || g(Z, !1), !(!e(xe) || Se.target.closest(".popover, .pill, .corner")) && (Se.preventDefault(), Se.stopPropagation(), g(xe, ""));
  }
  zt(() => {
    w()?.day, e(tt), g(xe, "");
  }), zt(() => document.documentElement.style.setProperty("--rail", e(xe) || e(Z) ? "hidden" : "visible"));
  const Re = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  bn(() => {
    const Se = document.documentElement.style, Ee = new ResizeObserver(() => Se.setProperty("--header-h", `calc(${e(ke).offsetHeight}px - var(--header-top))`));
    Ee.observe(e(ke));
    for (const [Le, Ge] of Object.entries(Re)) Se.setProperty(Le, Ge);
    return () => {
      Ee.disconnect();
      for (const Le in Re) Se.removeProperty(Le);
    };
  });
  var qe = z0();
  Ct("keydown", _n, Ze), Ct("click", _n, _e, !0);
  var nt = Xe(qe);
  let wt;
  var Et = f(nt);
  let le;
  var ne = f(Et), Ae = h(Et, 2), De = f(Ae), it = h(Ae, 2);
  {
    var bt = (Se) => {
      var Ee = l0();
      let Le;
      var Ge = f(Ee);
      is(Ge, { name: "person" }), N(() => Le = Ye(Ee, 1, "corner svelte-cmxzsd", null, Le, { away: e(Z), beside: Y() })), X("click", Ee, () => W()()), b(Se, Ee);
    };
    K(it, (Se) => {
      W() && !w() && Se(bt);
    });
  }
  var Fe = h(it, 2);
  {
    var Oe = (Se) => {
      var Ee = i0();
      let Le;
      var Ge = f(Ee);
      is(Ge, { name: "keep" }), N(() => {
        Le = Ye(Ee, 1, "corner svelte-cmxzsd", null, Le, { away: e(Z) }), ve(Ee, "aria-expanded", e(xe) === "keep");
      }), X("click", Ee, ($e) => Ie("keep", $e)), b(Se, Ee);
    };
    K(Fe, (Se) => {
      Y() && !w() && Se(Oe);
    });
  }
  var ct = h(Fe, 2);
  {
    var vt = (Se) => {
      var Ee = c0();
      let Le;
      var Ge = f(Ee);
      is(Ge, { name: "out" }), N(() => {
        Le = Ye(Ee, 1, "out svelte-cmxzsd", null, Le, { open: e(Z) }), ve(Ee, "aria-expanded", e(Z));
      }), X("click", Ee, pe), b(Se, Ee);
    };
    K(ct, (Se) => {
      de() && !w() && Se(vt);
    });
  }
  var kt = h(ct, 2);
  {
    var pt = (Se) => {
      var Ee = d0();
      xt(Ee, 21, () => e(Je), (Le) => Le.dimension + " " + Le.value, (Le, Ge) => {
        var $e = u0(), rt = f($e), ot = f(rt);
        N(() => {
          ve($e, "aria-label", `Remove ${e(Ge).title ?? ""}: ${e(Ge).label ?? ""}`), L(ot, e(Ge).label);
        }), X("click", $e, () => _t(e(Ge))), b(Le, $e);
      }), b(Se, Ee);
    };
    K(kt, (Se) => {
      e(Je).length && !w() && Se(pt);
    });
  }
  Gn(nt, (Se) => g(ke, Se), () => e(ke));
  var J = h(nt, 2);
  let be;
  var Be = f(J);
  {
    var et = (Se) => {
      var Ee = w0(), Le = Xe(Ee);
      bs(Le, () => "close", () => "Stop selecting", () => () => D()(!1));
      var Ge = h(Le, 2), $e = f(Ge);
      {
        var rt = (Tt) => {
          var Ot = h0(), Mt = Xe(Ot), Rt = f(Mt), vn = h(Mt, 2);
          {
            var zn = (kn) => {
              var Nn = f0(), hn = f(Nn);
              N((Wt) => L(hn, Wt), [() => He(_().stacks, "stack")]), b(kn, Nn);
            };
            K(vn, (kn) => {
              _().stacks && kn(zn);
            });
          }
          N((kn) => L(Rt, kn), [() => He(_().photos, "photo")]), b(Tt, Ot);
        }, ot = (Tt) => {
          var Ot = v0();
          b(Tt, Ot);
        };
        K($e, (Tt) => {
          _().photos ? Tt(rt) : Tt(ot, -1);
        });
      }
      var Ht = h(Ge, 2);
      {
        var Ut = (Tt) => {
          var Ot = m0(), Mt = Xe(Ot);
          {
            var Rt = (Wt) => {
              a(Wt, () => "who", () => "person", () => "Who is not in these photos");
            };
            K(Mt, (Wt) => {
              ie().all.length && Wt(Rt);
            });
          }
          var vn = h(Mt, 2), zn = h(vn, 2);
          {
            var kn = (Wt) => {
              var cn = p0();
              N(() => cn.disabled = ee()), X("click", cn, () => G()()), b(Wt, cn);
            };
            K(zn, (Wt) => {
              G() && Wt(kn);
            });
          }
          var Nn = h(zn, 2);
          {
            var hn = (Wt) => {
              var cn = g0(), Sa = f(cn);
              N(() => {
                cn.disabled = ee(), L(Sa, ae() ? "Put back" : "Take out");
              }), X("click", cn, () => B()()), b(Wt, cn);
            };
            K(Nn, (Wt) => {
              B() && Wt(hn);
            });
          }
          X("click", vn, () => H()()), b(Tt, Ot);
        };
        K(Ht, (Tt) => {
          _().photos && Tt(Ut);
        });
      }
      b(Se, Ee);
    }, gt = (Se) => {
      var Ee = _0(), Le = Xe(Ee);
      bs(Le, () => "close", () => "Back to all photos", () => () => M()());
      var Ge = h(Le, 2);
      bs(Ge, () => "back", () => "Previous day", () => () => I()(w().previous), () => !w().previous);
      var $e = h(Ge, 2);
      bs($e, () => "next", () => "Next day", () => () => I()(w().next), () => !w().next);
      var rt = h($e, 2);
      r(rt), b(Se, Ee);
    }, mt = (Se) => {
      var Ee = b0(), Le = Xe(Ee);
      a(Le, () => "filters", () => "filter", () => "Filters", () => e(Je).length);
      var Ge = h(Le, 2);
      a(Ge, () => "sort", () => "sort", () => "Sort");
      var $e = h(Ge, 2);
      {
        var rt = (Ut) => {
          a(Ut, () => "mix", () => "mix", () => "Style");
        };
        K($e, (Ut) => {
          S() && Ut(rt);
        });
      }
      var ot = h($e, 2);
      r(ot);
      var Ht = h(ot, 2);
      bs(Ht, () => "select", () => "Select", () => () => D()(!0)), b(Se, Ee);
    };
    K(Be, (Se) => {
      e(tt) ? Se(et) : w() ? Se(gt, 1) : Se(mt, -1);
    });
  }
  Rn(J, (Se) => Pn?.(Se));
  var ut = h(J, 2);
  {
    var At = (Se) => {
      Jr(Se, {
        label: "Filters",
        get from() {
          return e(ue);
        },
        children: (Ee, Le) => {
          var Ge = k0(), $e = Xe(Ge), rt = h(f($e), 2);
          {
            var ot = (Ot) => {
              var Mt = y0(), Rt = Xe(Mt), vn = f(Rt), zn = h(Rt, 2);
              N((kn) => L(vn, kn), [
                () => e(me) === null ? "" : He(e(me), "photo")
              ]), X("click", zn, () => j()()), b(Ot, Mt);
            }, Ht = (Ot) => {
              var Mt = x0();
              X("click", Mt, () => location.assign("/accounts")), b(Ot, Mt);
            };
            K(rt, (Ot) => {
              e(Je).length ? Ot(ot) : ls && Ot(Ht, 1);
            });
          }
          var Ut = h($e, 2), Tt = f(Ut);
          Id(Tt, {
            get dimensions() {
              return e(ge);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return m();
            }
          }), b(Ee, Ge);
        },
        $$slots: { default: !0 }
      });
    }, Ce = (Se) => {
      Jr(Se, {
        label: "Sort",
        get from() {
          return e(ue);
        },
        children: (Ee, Le) => {
          var Ge = T0(), $e = h(Xe(Ge), 2), rt = f($e);
          xt(rt, 21, () => e(Te), (Ot) => Ot.name, (Ot, Mt) => {
            var Rt = S0();
            let vn;
            var zn = f(Rt), kn = f(zn);
            N(() => {
              vn = Ye(Rt, 1, "item svelte-cmxzsd", null, vn, { on: e(Mt) === e(Ke) }), ve(Rt, "aria-checked", e(Mt) === e(Ke)), L(kn, e(Mt).name);
            }), X("click", Rt, () => e(Mt) !== e(Ke) && x()(e(Mt).ways[0].value)), b(Ot, Rt);
          });
          var ot = h(rt, 2);
          {
            var Ht = (Ot) => {
              var Mt = M0(), Rt = f(Mt);
              jc(Rt, () => "Order", () => e(Ke).ways, l, x), b(Ot, Mt);
            };
            K(ot, (Ot) => {
              e(Ke) && Ot(Ht);
            });
          }
          var Ut = h(ot, 2);
          {
            var Tt = (Ot) => {
              var Mt = E0(), Rt = h(f(Mt), 2);
              jc(Rt, () => "Dates", () => Di, i, C), ka(3, Mt, () => Bm, () => ({ duration: 200 })), b(Ot, Mt);
            };
            K(Ut, (Ot) => {
              i() !== null && Ot(Tt);
            });
          }
          b(Ee, Ge);
        },
        $$slots: { default: !0 }
      });
    }, ht = (Se) => {
      Jr(Se, {
        label: "Style",
        get from() {
          return e(ue);
        },
        children: (Ee, Le) => {
          var Ge = A0(), $e = f(Ge);
          Fd($e, {
            get groups() {
              return S();
            },
            get mix() {
              return T();
            },
            get onmix() {
              return R();
            }
          }), b(Ee, Ge);
        },
        $$slots: { default: !0 }
      });
    }, It = (Se) => {
      Jr(Se, {
        label: "Stacks",
        get from() {
          return e(ue);
        },
        children: (Ee, Le) => {
          var Ge = R0(), $e = f(Ge);
          {
            let rt = /* @__PURE__ */ q(() => s()?.stacking), ot = /* @__PURE__ */ q(() => !v() && u() !== null && u() === d());
            Bd($e, {
              get stacking() {
                return c();
              },
              get offered() {
                return e(rt);
              },
              get selected() {
                return _();
              },
              get none() {
                return e(ot);
              },
              get onstack() {
                return A();
              }
            });
          }
          b(Ee, Ge);
        },
        $$slots: { default: !0 }
      });
    }, Pt = (Se) => {
      Jr(Se, {
        label: "Keep on this phone",
        get from() {
          return e(ue);
        },
        children: (Ee, Le) => {
          var Ge = P0(), $e = h(Xe(Ge), 2);
          Zm($e, {
            get keeping() {
              return Y();
            },
            get onkeep() {
              return te();
            },
            get onlook() {
              return Q();
            },
            get onallow() {
              return ye();
            }
          }), b(Ee, Ge);
        },
        $$slots: { default: !0 }
      });
    }, yt = (Se) => {
      Jr(Se, {
        label: "Who is not in these photos",
        get from() {
          return e(ue);
        },
        children: (Ee, Le) => {
          Hd(Ee, {
            get people() {
              return ie().all;
            },
            get disabled() {
              return ee();
            },
            onnot: (Ge) => {
              g(xe, ""), $()(Ge);
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Xt = (Se) => {
      Jr(Se, {
        label: "Zoom",
        get from() {
          return e(ue);
        },
        slim: !0,
        children: (Ee, Le) => {
          e0(Ee, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return z();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    K(ut, (Se) => {
      e(xe) === "filters" ? Se(At) : e(xe) === "sort" ? Se(Ce, 1) : e(xe) === "mix" && S() ? Se(ht, 2) : e(xe) === "stacks" ? Se(It, 3) : e(xe) === "keep" && Y() ? Se(Pt, 4) : e(xe) === "who" && ie().all.length ? Se(yt, 5) : e(xe) === "zoom" && Se(Xt, 6);
    });
  }
  N(
    (Se, Ee) => {
      wt = Ye(nt, 1, "title svelte-cmxzsd", null, wt, { three: W() && Y() && !w() }), ve(Et, "aria-busy", v()), le = Ye(Et, 1, "svelte-cmxzsd", null, le, { loading: v() }), L(ne, Se), L(De, Ee), be = Ye(J, 1, "glass pill svelte-cmxzsd", null, be, { picking: e(tt) });
    },
    [
      () => w() ? mr(w().day, "short") : e(me) === null ? "Photos" : He(e(me), "photo"),
      () => [
        w() ? e(me) !== null && He(e(me), "photo") : e(lt),
        e(ce) > 0 && He(e(ce), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), b(n, qe), Ft();
}
Bt(["click"]);
const ho = 12, Vd = (n, t, a) => ({ name: "AES-GCM", iv: n, additionalData: new TextEncoder().encode(`${t}/${a}`) });
async function C0(n, t, a, r) {
  const s = crypto.getRandomValues(new Uint8Array(ho)), o = new Uint8Array(await crypto.subtle.encrypt(Vd(s, t, a), n, r)), l = new Uint8Array(ho + o.length);
  return l.set(s), l.set(o, ho), l;
}
async function L0(n, t, a, r) {
  return crypto.subtle.decrypt(Vd(new Uint8Array(r, 0, ho), t, a), n, new Uint8Array(r, ho));
}
const Gi = "index.json", N0 = /^(sealed|pictures)-(\d+|full)$/, _l = () => navigator.storage.getDirectory(), Xi = (n, t) => `${t ? "pictures" : "sealed"}-${To(n)}`;
async function Vi(n) {
  const t = /* @__PURE__ */ new Set();
  for await (
    const a of
    /** @type {any} */
    (await _l()).keys()
  ) {
    const [, r, s] = N0.exec(a) ?? [];
    n.includes(r) && t.add(yd(s));
  }
  return [...t];
}
const Jd = () => Vi(["sealed", "pictures"]), Zd = () => Vi(["pictures"]);
async function hi(n, { create: t = !1, plain: a = !1 } = {}) {
  const r = await (await _l()).getDirectoryHandle(Xi(n, a), { create: t });
  let s = [];
  try {
    s = JSON.parse(await (await (await r.getFileHandle(Gi)).getFile()).text());
  } catch (o) {
    if (o.name !== "NotFoundError" && !(o instanceof SyntaxError)) throw o;
  }
  return { folder: r, packs: s };
}
async function Qd(n) {
  (await Zd()).includes(n) && await (await _l()).removeEntry(Xi(n, !0), { recursive: !0 });
}
async function $d(n) {
  await Qd(n), (await Vi(["sealed"])).includes(n) && await (await _l()).removeEntry(Xi(n, !1), { recursive: !0 });
}
class As extends Error {
}
async function ef(n, t, a) {
  try {
    const r = await (await n.getFileHandle(t, { create: !0 })).createWritable();
    await r.write(a), await r.close();
  } catch (r) {
    throw new As("could not be written", { cause: r });
  }
}
let I0 = 0;
async function tf(n, t, a, r) {
  const s = await Promise.all(r.map(({ s: l, bytes: i }) => C0(t, To(a), l, i))), o = `${Date.now().toString(36)}-${I0++}`;
  try {
    await ef(n, o, new Blob(s));
  } catch (l) {
    throw await n.removeEntry(o).catch(() => {
    }), l;
  }
  return { name: o, ids: r.map(({ s: l }) => l), sizes: s.map((l) => l.length) };
}
async function D0(n, { name: t, ids: a, sizes: r }) {
  const s = new Uint8Array(await (await (await n.getFileHandle(t)).getFile()).arrayBuffer());
  let o = 0;
  const l = a.map((i, c) => ({ s: i, bytes: s.subarray(o, o += r[c]) }));
  return o === s.length ? l : null;
}
async function j0(n, t, a, r) {
  const s = r.length > 1 ? [r[0], r[r.length - 1]] : r;
  for (const { name: o, ids: l, sizes: i } of s) {
    const c = await (await (await n.getFileHandle(o)).getFile()).slice(0, i[0]).arrayBuffer();
    if (await L0(t, To(a), l[0], c).then(() => !0, () => !1)) return !0;
  }
  return !s.length;
}
const nf = (n, t) => ef(n, Gi, JSON.stringify(t));
async function vi(n) {
  const t = /* @__PURE__ */ new Set();
  for await (const a of n.keys()) a !== Gi && t.add(a);
  return t;
}
async function Wo(n, t) {
  for (const a of t) await n.removeEntry(a);
}
const F0 = {
  goesOn: !0,
  can: () => !0,
  app: () => ea.version?.() ?? 1,
  // which the first does not say
  updates: () => ea.updates?.() ?? null,
  allow: () => ea.allow?.(),
  level: () => yd(ea.level()),
  choose: (n) => ea.keep(To(n)),
  lock: () => ea.lock(),
  /** A later one sees to this itself. The first shows what it kept for the owner to whoever is signed in. */
  signedIn(n) {
    !ea.version && n && this.level() && ea.keep("0");
  },
  /** It says how far it is with `photosapp`, as `{state, done, total}`. */
  follow(n) {
    window.addEventListener("photosapp", (t) => n(
      /** @type {CustomEvent} */
      t.detail
    )), n(JSON.parse(ea.told()));
  },
  async settle() {
    ea.sync();
    for (const n of await Jd()) await $d(n);
    return null;
  }
};
function B0(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const af = "photos.keep", H0 = 4, rf = 3e3, sf = 3e7, Cl = () => Math.max(0, Number(localStorage.getItem(af)) || 0), rl = () => navigator.serviceWorker.controller?.postMessage({ kept: !0 });
async function pi({ folder: n, packs: t }) {
  await nf(n, t), rl();
}
async function q0({ edge: n, size: t, list: a }, r, s) {
  const o = await fetch(`/many/${To(n)}/${a.join(",")}`, { signal: s });
  if (!o.ok) throw new Error(`/many ${o.status}`);
  const l = new Uint8Array(await o.arrayBuffer()), i = B0(l);
  if (i.length !== a.length) throw new Error("/many was cut short");
  const c = i.flatMap((u, d) => u ? [{ s: a[d], bytes: l.subarray(...u) }] : []);
  !c.length || s.aborted || t.packs.push(await tf(t.folder, r, n, c));
}
const Ll = (n) => n.reduce((t, a) => t + a, 0);
async function of(n, t) {
  const a = new AbortController(), r = AbortSignal.any([n, a.signal]);
  let s = null;
  const o = (l) => {
    s ??= l, a.abort();
  };
  return await Promise.all(Array.from({ length: H0 }, () => t(r).catch(o))), s;
}
async function U0(n, t, a) {
  const r = [];
  for (const i of await Zd()) {
    const { folder: c, packs: u } = await hi(i, { plain: !0 }), d = await vi(c);
    r.push({ edge: i, folder: c, packs: u.filter(({ name: p }) => d.has(p)) });
  }
  if (!r.length) return;
  const s = Ll(r.flatMap(({ packs: i }) => i.flatMap(({ sizes: c }) => c)));
  let o = 0;
  a({ state: "sealing", done: o, total: s });
  const l = s > sf ? await lf() : null;
  try {
    for (const { edge: i, folder: c, packs: u } of r) {
      const d = await hi(i, { create: !0 }), p = await vi(d.folder);
      d.packs = d.packs.filter(({ name: S }) => p.delete(S)), await Wo(d.folder, p);
      const v = new Set(d.packs.flatMap(({ ids: S }) => S)), w = [];
      let k = performance.now();
      const _ = async () => {
        for (let S = !1; ; S = !0) {
          const T = w.splice(0);
          try {
            await pi(d), await Wo(c, T.map(({ pack: R }) => R.name));
          } catch (R) {
            const C = T.pop();
            if (!(R instanceof As) || !C) throw R;
            if (w.unshift(...T), u.push(C.pack), o -= Ll(C.pack.sizes), !C.sealed) continue;
            d.packs.splice(d.packs.indexOf(C.sealed), 1), await Wo(d.folder, [C.sealed.name]);
            continue;
          }
          if (S && !T.length) throw new As("no room for a pack and the index");
          return T.length;
        }
      };
      let m = Promise.resolve(0);
      const x = () => (k = performance.now(), m = m.catch(() => 0).then(_));
      for (; ; ) {
        const S = await of(t, async (R) => {
          for (let C; !R.aborted && (C = u.shift()); ) {
            try {
              const A = C.ids.every((j) => v.has(j)) ? null : await D0(c, C), z = A && await tf(d.folder, n, i, A);
              z && d.packs.push(z), w.push({ pack: C, sealed: z });
            } catch (A) {
              throw u.push(C), A;
            }
            o += Ll(C.sizes), a({ done: o }), performance.now() - k > rf && await x();
          }
        }), T = await x();
        if (t.aborted) return;
        if (!S && !u.length) break;
        if (S && !(S instanceof As)) throw S;
        if (!T) throw S ?? new As("no room for the index");
      }
      await Qd(i);
    }
  } finally {
    l?.release().catch(() => {
    });
  }
  rl();
}
async function lf() {
  try {
    return await navigator.wakeLock?.request("screen");
  } catch {
    return null;
  }
}
const W0 = {
  goesOn: !1,
  needsKey: !0,
  can: () => "createWritable" in (window.FileSystemFileHandle?.prototype ?? {}),
  level: Cl,
  app: () => /Android/.test(navigator.userAgent) ? 0 : 1 / 0,
  choose(n) {
    localStorage.setItem(af, String(n)), n && navigator.storage?.persist?.();
  },
  async settle({ signal: n, key: t, read: a, show: r, again: s, wifi: o }) {
    const l = Cl();
    for (const p of await Jd()) p > l && await $d(p);
    if (rl(), !l)
      return r({ state: "", done: 0, total: 0 }), null;
    if (!t) throw new Error("no key");
    if (await U0(t, n, r), n.aborted) return null;
    const i = await a(n), c = [];
    let u = 0, d = 0;
    for (const { edge: p, bytes: v, photos: w } of i) {
      if (p > l || !w.length) continue;
      const { folder: k, packs: _ } = await hi(p, { create: !0 }), m = await vi(k);
      let x = _.filter(({ name: A }) => m.has(A));
      await j0(k, t, p, x) || (x = []);
      const { good: S, missing: T } = Dv(w, x);
      for (const { name: A } of S) m.delete(A);
      await Wo(k, m), S.length < _.length && await nf(k, S);
      const R = { folder: k, packs: S }, C = v / w.length;
      d += v, u += C * (w.length - T.length);
      for (const A of Iv(T, Nv(p))) c.push({ size: R, edge: p, list: A, each: C });
    }
    return rl(), n.aborted || (r({ done: u, total: d, state: c.length ? "working" : "kept" }), !c.length) ? null : async (p) => {
      const v = new Set(c.map(({ size: k }) => k)), w = d - u > sf ? await lf() : null;
      try {
        await p();
        let k = performance.now();
        const _ = await of(n, async (m) => {
          for (let x; !m.aborted && (x = c.shift()); ) {
            if (o(), Cl() !== l) return void s();
            await q0(x, t, m), u += x.each * x.list.length, m.aborted || r({ done: u }), !(performance.now() - k < rf) && (k = performance.now(), await pi(x.size));
          }
        });
        for (const m of v) await pi(m).catch(() => {
        });
        if (_) throw _;
      } finally {
        w?.release().catch(() => {
        });
      }
      n.aborted || r({ state: "kept", done: d });
    };
  }
}, On = ea ? F0 : W0, Co = "photos.keep.views", Y0 = 3e4, K0 = 5 * 6e4, G0 = () => "serviceWorker" in navigator && "caches" in window && On.can();
class Nl extends Error {
}
function X0({ onState: n, onSaid: t, views: a }) {
  const r = { level: On.level(), offers: null, app: 0, updates: null, state: "", done: 0, total: 0, closed: On.goesOn, sealed: !On.goesOn || On.app() > 2 };
  let s = new AbortController(), o = Promise.resolve(), l = null, i = 0, c = 0, u = !1, d = 0;
  const p = (M) => {
    Object.assign(r, M), n({ ...r });
  }, v = On.follow ? () => {
  } : p, w = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), k = () => {
    if (w()) throw new Nl();
  }, _ = () => navigator.serviceWorker.controller;
  function m() {
    return new Promise((M) => {
      const { port1: D, port2: H } = new MessageChannel();
      D.onmessage = ({ data: G }) => M(G), _().postMessage({ ask: "check", key: !!(On.needsKey && On.level()) }, [H]);
    });
  }
  async function x() {
    if (!_()) return;
    i = Date.now();
    const M = await m();
    if (t(M), !M.signedOut) {
      if (On.signedIn?.(M.who), !M.offline)
        return l = M.key ?? null, R(M.mark);
      i = 0, On.level() && r.state !== "kept" && v({ state: "offline" });
    }
  }
  async function S(M) {
    const D = await fetch("/api/pictures", { signal: M });
    if (!D.ok) throw new Error(`/api/pictures ${D.status}`);
    const H = await D.json(), G = jv(H);
    return d = H.app?.version ?? 0, p({ offers: Fv(G) }), T(), G;
  }
  const T = () => d && p({ app: d > On.app() ? d : 0, updates: On.updates?.() ?? null });
  function R(M = null) {
    s.abort(), s = new AbortController(), clearTimeout(c);
    const { signal: D } = s;
    u = !1;
    const H = () => navigator.locks.request("keep", { signal: D }, () => C(D, M));
    return o = o.then(H).catch((G) => {
      if (D.aborted) return;
      const B = G instanceof As;
      u = G instanceof Nl, v({ state: B ? "full" : u ? "wifi" : "offline" }), !B && !u && (c = setTimeout(() => R(M), Y0));
    }), o;
  }
  async function C(M, D) {
    if (M.aborted) return;
    const H = On.level();
    p({ level: H });
    const G = await On.settle({ signal: M, key: l, read: S, show: v, again: () => R(), wifi: k });
    if (!H || M.aborted) return;
    if (w()) {
      if (G) throw new Nl();
      u = await z(D);
      return;
    }
    const B = () => j(M, D);
    await (G ? G(B) : B());
  }
  const A = (M) => `${M} ${JSON.stringify(a().map((D) => D(null)))}`, z = async (M) => !!M && (localStorage.getItem(Co) !== A(M) || !await caches.has(Ov(M)));
  async function j(M, D) {
    if (!await z(D)) return;
    localStorage.removeItem(Co);
    const H = A(D);
    for (const G of a())
      for (let B = null; ; ) {
        k();
        const ae = await fetch(G(B), { signal: M, priority: "low", headers: { [Cv]: "1" } });
        if (!ae.ok) throw new Error(`the lists ${ae.status}`);
        if (B = (await ae.json()).next, !B) break;
      }
    localStorage.setItem(Co, H);
  }
  const I = () => {
    document.hidden || (T(), navigator.onLine && (u || r.state === "offline" || r.state === "wifi" || Date.now() - i > K0) && x());
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(M) {
      On.follow ? On.follow(p) : p({}), navigator.serviceWorker.addEventListener("message", ({ data: D }) => D.news ? x() : t(D)), document.addEventListener("visibilitychange", I), window.addEventListener("online", I), navigator.connection?.addEventListener?.("change", I), navigator.serviceWorker.addEventListener("controllerchange", () => i && x()), M && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, _() || await new Promise((D) => navigator.serviceWorker.addEventListener("controllerchange", D, { once: !0 })), await x();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? T() : S().catch(() => {
    }),
    allow: () => On.allow?.(),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(M) {
      return On.choose(M), localStorage.removeItem(Co), p({ level: M }), v({ state: M ? "working" : "" }), _() && M ? x() : R();
    },
    /** After a sign-out that did not go through. */
    resume: x,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), l = null, navigator.onLine && On.lock?.(), On.level() > 0 && !!_();
    }
  };
}
const V0 = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/take-out", "That was not saved."],
  ["/api/people", "That was not saved."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Fc = "That photo is no longer in the library.", Bc = "The file for that photo is not where it should be.", J0 = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Fc,
  "/api/reveal 404": Fc,
  "/api/reveal 403": Bc,
  "/api/reveal 409": Bc
};
function Z0(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = V0.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: J0[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Q0(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function $0(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (A) => Math.sqrt(A) * 120, easing: l = Q0 } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var p = ew(n), v = n.clientWidth / a.width / p, w = n.clientHeight / a.height / p, k = t.left + t.width * u, _ = t.top + t.height * d, m = a.left + a.width * u, x = a.top + a.height * d, S = (k - m) * v, T = (_ - x) * w, R = t.width / a.width, C = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + T * T)) : o,
    easing: l,
    css: (A, z) => {
      var j = z * S, I = z * T, M = A + z * R, D = A + z * C;
      return `transform: ${c} translate(${j}px, ${I}px) scale(${M}, ${D});`;
    }
  };
}
function ew(n) {
  if ("currentCSSZoom" in n)
    return (
      /** @type {number} */
      n.currentCSSZoom
    );
  for (var t = n, a = 1; t !== null; )
    a *= +getComputedStyle(t).zoom, t = /** @type {Element | null} */
    t.parentElement;
  return a;
}
const tw = 0.92;
async function nw(n, t, a) {
  const r = await fetch(n, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: c, value: u } = await i.read();
    if (c) break;
    o.push(u), l += u.length, t(s ? Math.min(1, l / s) * tw : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const aw = (n, t, a) => Math.max(n, t) > a ? { state: "full", pixels: n * t } : { state: "failed" }, rw = (n) => {
  const t = n / 1e6;
  return `${t < 9.95 ? Number(t.toFixed(1)) : Math.round(t)} MP`;
}, sw = (n, t) => !n?.saveData && (n?.type ? ["wifi", "ethernet"].includes(n.type) : t);
var ow = /* @__PURE__ */ Zn('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), lw = /* @__PURE__ */ Zn('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), iw = /* @__PURE__ */ Zn('<path d="M9 5.6v4M9 12.1v.1"></path>'), cw = /* @__PURE__ */ E('<span class="n svelte-90l7ri"> </span>'), uw = /* @__PURE__ */ E('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), dw = /* @__PURE__ */ E('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function fw(n, t) {
  jt(t, !0);
  let a = se(t, "state", 3, null), r = se(
    t,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = se(t, "pixels", 3, 0), o = se(t, "shown", 3, !1), l = se(t, "corner", 19, () => ({ x: 0, y: 0 })), i = se(t, "pinch", 3, 1);
  const c = 2 * Math.PI * 7, u = /* @__PURE__ */ q(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ q(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var p = dw();
  let v;
  var w = f(p);
  let k;
  var _ = f(w);
  {
    var m = (x) => {
      var S = uw(), T = Xe(S);
      let R;
      var C = h(f(T));
      {
        var A = (ae) => {
          var ie = ow();
          ve(ie, "stroke-dasharray", c);
          let $;
          N(() => $ = Jt(ie, "", $, {
            "stroke-dashoffset": c * (1 - (e(u) ? 1 : r() ?? 0.25))
          })), b(ae, ie);
        };
        K(C, (ae) => {
          a() !== "failed" && ae(A);
        });
      }
      var z = h(C);
      {
        var j = (ae) => {
          var ie = lw();
          b(ae, ie);
        };
        K(z, (ae) => {
          e(u) && ae(j);
        });
      }
      var I = h(z);
      {
        var M = (ae) => {
          var ie = iw();
          b(ae, ie);
        };
        K(I, (ae) => {
          a() === "failed" && ae(M);
        });
      }
      var D = h(T, 2), H = f(D), G = h(D, 2);
      {
        var B = (ae) => {
          var ie = cw(), $ = f(ie);
          N((ee) => L($, ee), [() => rw(s())]), b(ae, ie);
        };
        K(G, (ae) => {
          a() === "full" && ae(B);
        });
      }
      N(() => {
        R = Ye(T, 0, "svelte-90l7ri", null, R, { spins: a() === "loading" && r() === null }), L(H, e(d));
      }), b(x, S);
    };
    K(_, (x) => {
      o() && x(m);
    });
  }
  Rn(w, (x) => Pn?.(x)), N(() => {
    v = Jt(p, "", v, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), k = Ye(w, 1, "glass detail svelte-90l7ri", null, k, { shown: o(), here: e(u) });
  }), b(n, p), Ft();
}
function hw(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function vw(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function pw(n) {
  return { action: "remove", photos: [n.s] };
}
function gw(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function mw(n) {
  return n?.endsWith("-alone") ?? !1;
}
const ww = 25;
function Hc(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = wl(o) * a;
    s + Ln + l > t && (r.push([]), s = -Ln), r.at(-1).push(l), s += Ln + l;
  }
  return r;
}
function qc(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(wl)));
  const o = (d) => {
    const p = Hc(n, t, d).length;
    return p * d + Ln * (p - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < ww && r < s; d++) {
    const p = (r + s) / 2;
    o(p) ? r = p : s = p;
  }
  const l = Hc(n, t, r), i = (d) => d.reduce((p, v) => p + v, 0) + Ln * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (a - l.length * r - Ln * (l.length - 1)) / 2;
  return l.flatMap((d, p) => {
    let v = c;
    return d.map((w) => {
      const k = {
        x: Math.round(v),
        y: Math.round(u + p * (r + Ln)),
        w: Math.round(w),
        h: Math.round(r)
      };
      return v += w + Ln, k;
    });
  });
}
function Uc(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function _w(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const $r = { scale: 1, x: 0, y: 0 }, bw = 8, yw = 2, xw = 2e-3, kw = 0.01, Sw = 33, Mw = (n, t, a) => Math.max(bw, yw * t / (Math.max(n.w, n.h, 1) * a)), Ew = 2.5, Tw = ({ deltaY: n, deltaMode: t, ctrlKey: a }) => Math.exp(-n * (t === 1 ? Sw : 1) * (a && Math.abs(n) < 50 ? kw : xw));
function Wc(n, t, a, r) {
  const s = Math.max(0, (t - a) / 2);
  return Math.min(Math.max(n, Math.min(0, -s - r)), Math.max(0, s - r));
}
function io(n, t, a, r, s) {
  return n.scale <= 1 ? $r : {
    scale: n.scale,
    x: Wc(n.x + t, r.w * n.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: Wc(n.y + a, r.h * n.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function Aw(n, t, a, r, s, o) {
  const l = Math.min(Math.max(n.scale * t, 1), o), i = l / n.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return io({ ...n, scale: l }, (c - n.x) * (1 - i), (u - n.y) * (1 - i), r, s);
}
const Rw = 8, Pw = 300, zw = 40, Ow = 60;
function Cw({ onpinch: n, onpan: t, onthrow: a, ontap: r }) {
  const s = /* @__PURE__ */ new Map();
  let o = null, l = null, i = !1, c = { x: 0, y: 0, at: 0 }, u = null;
  function d() {
    const [_, m] = [...s.values()];
    return m ? { x: (_.x + m.x) / 2, y: (_.y + m.y) / 2, gap: Math.max(1, Math.hypot(_.x - m.x, _.y - m.y)) } : _ && { ..._, gap: 0 };
  }
  function p({ pointerId: _, clientX: m, clientY: x, timeStamp: S }) {
    s.set(_, { x: m, y: x }), i = s.size > 1, l = { x: m, y: x }, c = { x: 0, y: 0, at: S }, o = d();
  }
  function v({ pointerId: _, clientX: m, clientY: x, timeStamp: S }) {
    if (!s.has(_)) return;
    if (s.set(_, { x: m, y: x }), !i) {
      if (Math.hypot(m - l.x, x - l.y) < Rw) return;
      i = !0, o = d(), c.at = S;
      return;
    }
    const T = d(), [R, C] = [T.x - o.x, T.y - o.y];
    if (s.size > 1) n(T.gap / o.gap, o, R, C);
    else {
      const A = Math.max(1, S - c.at);
      c = { x: c.x * 0.3 + R / A * 0.7, y: c.y * 0.3 + C / A * 0.7, at: S }, t(R, C);
    }
    o = T;
  }
  function w({ pointerId: _, clientX: m, clientY: x, timeStamp: S }) {
    if (!s.delete(_)) return;
    if (o = d(), s.size) {
      c = { x: 0, y: 0, at: S };
      return;
    }
    if (i) {
      S - c.at < Ow && (c.x || c.y) && a(c.x, c.y);
      return;
    }
    const T = u !== null && S - u.at < Pw && Math.hypot(m - u.x, x - u.y) < zw;
    u = T ? null : { x: m, y: x, at: S }, r({ x: m, y: x }, T);
  }
  function k({ pointerId: _ }) {
    s.delete(_), i = !0, o = d();
  }
  return { down: p, move: v, up: w, cancel: k, moved: () => i };
}
const Il = (n) => {
  var t = Lw();
  b(n, t);
};
var Lw = /* @__PURE__ */ Zn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Nw = /* @__PURE__ */ E('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), Iw = /* @__PURE__ */ E('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), Dw = /* @__PURE__ */ E('<button class="picture svelte-5g1i2z" type="button"><!></button>'), jw = /* @__PURE__ */ E('<div class="picture svelte-5g1i2z"><!></div>'), Fw = /* @__PURE__ */ E('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Bw = /* @__PURE__ */ E('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Hw = /* @__PURE__ */ E('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), qw = /* @__PURE__ */ E("<div><!> <!></div>"), Uw = /* @__PURE__ */ E('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Ww = /* @__PURE__ */ E('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Yw = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Kw = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Gw = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z"> </button>'), Xw = /* @__PURE__ */ E('<button class="reset svelte-5g1i2z" type="button"> </button>'), Vw = /* @__PURE__ */ E('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Jw(n, t) {
  jt(t, !0);
  const a = (re, ze = Qt, Ue = Qt, St = Qt) => {
    var Dt = Iw(), Vt = Xe(Dt), dn = h(Vt, 2);
    let Fn;
    var or = h(dn, 2);
    {
      var Xr = (ha) => {
        var pn = Nw();
        N(() => ve(pn, "src", e(Je))), Ct("load", pn, (Sn) => {
          const Bn = (
            /** @type {HTMLImageElement} */
            Sn.currentTarget
          );
          Bn.classList.add("loaded"), g(Z, Math.max(Bn.naturalWidth, Bn.naturalHeight), !0), g(ge, aw(Bn.naturalWidth, Bn.naturalHeight, kd));
        }), Ct("error", pn, Be), b(ha, pn);
      };
      K(or, (ha) => {
        ze().id === e(ce) && e(Je) && e(tt) === e(ce) && ha(Xr);
      });
    }
    N(
      (ha, pn, Sn) => {
        ve(Vt, "src", ha), ve(Vt, "decoding", mn && !St() ? "async" : "sync"), ve(dn, "src", pn), ve(dn, "decoding", e(W) >= 0 ? "sync" : "async"), Fn = Ye(dn, 1, "svelte-5g1i2z", null, Fn, Sn);
      },
      [
        () => Es(ze().s),
        () => Qo(ze().s, Math.max(Ue().w, Ue().h) * devicePixelRatio),
        () => ({ loaded: e(ae).has(ze().id) })
      ]
    ), Ct("load", dn, () => g(ae, new Set(e(ae)).add(ze().id), !0)), b(re, Dt);
  };
  let r = se(t, "frames", 19, () => []), s = se(t, "cover", 3, null), o = se(t, "origin", 3, null), l = se(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = se(t, "caption", 3, async () => null), c = se(t, "onsameday", 3, null), u = se(t, "name", 3, null), d = se(t, "onfix", 3, () => {
  }), p = se(t, "fixing", 3, !1), v = se(t, "still", 3, !1), w = se(t, "back", 3, !1), k = se(t, "forward", 3, !1), _ = se(t, "onstep", 3, () => {
  }), m = se(t, "onreveal", 3, null), x = se(t, "ontakeout", 3, null), S = se(t, "seeingOut", 3, !1), T = se(t, "onclose", 3, () => {
  }), R = /* @__PURE__ */ V(qt(document.documentElement.clientWidth)), C = /* @__PURE__ */ V(qt(document.documentElement.clientHeight));
  const A = 84, z = 44, j = /* @__PURE__ */ q(() => e(R) < 640), I = /* @__PURE__ */ q(() => e(j) ? 64 : 28), M = /* @__PURE__ */ q(() => e(j) ? 12 : 72), D = /* @__PURE__ */ q(() => r().length > 1), H = /* @__PURE__ */ q(() => e(D) ? `${r().length} photos in this stack` : "One photo"), G = /* @__PURE__ */ q(() => r().findIndex((re) => re.id === s()));
  let B = /* @__PURE__ */ V(null), ae = /* @__PURE__ */ V(qt(/* @__PURE__ */ new Set()));
  const ie = /* @__PURE__ */ q(() => Math.max(0, e(R) - e(M) * 2)), $ = /* @__PURE__ */ q(() => Math.max(0, e(C) - e(I) - A)), ee = /* @__PURE__ */ q(() => qc(r(), e(ie), e($)));
  let de = /* @__PURE__ */ V(null);
  const W = /* @__PURE__ */ q(() => _w(r(), e(de))), Y = /* @__PURE__ */ q(() => e(ee).map((re, ze) => ze === e(W) ? qc([r()[ze]], e(ie), e($))[0] : re)), te = /* @__PURE__ */ q(() => e(W) >= 0 ? `${e(W) + 1} of ${r().length}` : `${r().length} photos`), Q = /* @__PURE__ */ q(() => r()[e(W) >= 0 ? e(W) : Math.max(0, e(G))]), ye = 200, xe = 500, ue = /* @__PURE__ */ q(() => e(D) ? e(W) : 0);
  let he = /* @__PURE__ */ V($r), ke = /* @__PURE__ */ V(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), Ve = /* @__PURE__ */ V(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), Z = /* @__PURE__ */ V(
    0
    // the longer side of the photograph at its own size, once it is here
  ), me = /* @__PURE__ */ V(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), ce = /* @__PURE__ */ V(null), ge = /* @__PURE__ */ V(
    { state: null }
    // what has become of that one, for `Detail`
  ), Je = /* @__PURE__ */ V(null), tt = /* @__PURE__ */ V(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const He = /* @__PURE__ */ q(() => ({ w: e(R), h: e(C) })), Ne = (re) => ({
    ...e(Y)[re],
    x: e(Y)[re].x + e(M),
    y: e(Y)[re].y + e(I)
  });
  function Qe(re) {
    e(ue) < 0 || e(Rt) || (re.preventDefault(), !e(me) && (Ee(), Ot(), Te(Tw(re), { x: re.clientX, y: re.clientY })));
  }
  function Te(re, ze) {
    const Ue = Ne(e(ue)), St = Mw(Ue, e(Oe) === e(ce) ? e(Z) : 0, devicePixelRatio);
    g(he, Aw(e(he), re, ze, Ue, e(He), St)), e(Oe) === e(ce) && e(ge).state === "failed" && performance.now() - be > pt && Mi(J);
  }
  const Ke = 300, lt = 300;
  let _t = 1, Ie = null, Ze = !1, pe = 0, _e = 0, Re = 0, qe = !1, nt = !1, wt = /* @__PURE__ */ V(
    !1
    // a double tap's change of size is seen to happen
  );
  const Et = Cw({
    onpinch(re, ze, Ue, St) {
      if (e(Rt) || e(ke) > 1.01) return;
      if (e(ue) >= 0) {
        const dn = Ne(e(ue)), Fn = Ie && {
          x: dn.x + dn.w / 2 + e(he).x + Ie.x * dn.w * e(he).scale,
          y: dn.y + dn.h / 2 + e(he).y + Ie.y * dn.h * e(he).scale
        };
        Te(re, Fn ?? ze), g(he, io(e(he), Ue, St, dn, e(He)));
        return;
      }
      if (_t *= re, _t < 1.06) return;
      const Dt = ct(ze), Vt = Ne(Dt);
      Ie = {
        x: (ze.x - Vt.x) / Vt.w - 0.5,
        y: (ze.y - Vt.y) / Vt.h - 0.5
      }, $e(Dt, !1);
    },
    onpan(re, ze) {
      e(ue) >= 0 && e(ke) <= 1.01 && g(he, io(e(he), re, ze, Ne(e(ue)), e(He)));
    },
    onthrow(re, ze) {
      if (e(ue) < 0 || e(he).scale <= 1 || It()) return;
      let Ue = performance.now();
      const St = (Dt) => {
        const Vt = Math.min(Math.max(Dt - Ue, 0), 32);
        if (Ue = Dt, Re = 0, e(ue) < 0 || e(Rt)) return;
        const dn = e(he);
        if (g(he, io(e(he), re * Vt, ze * Vt, Ne(e(ue)), e(He))), Vt && e(
          he
          // at its edge
        ).x === dn.x && e(he).y === dn.y) return;
        const Fn = Math.exp(-Vt / lt);
        [re, ze] = [re * Fn, ze * Fn], Math.hypot(re, ze) > 0.03 && (Re = requestAnimationFrame(St));
      };
      Re = requestAnimationFrame(St);
    },
    ontap(re, ze) {
      if (Ze) return Wt();
      !ze || e(ue) < 0 || e(Rt) || e(ke) > 1.01 || (pe = performance.now() + Ke, Ee(), g(wt, !It()), e(he).scale > 1 ? g(he, $r) : Te(Ew, re));
    }
  });
  function le() {
    cancelAnimationFrame(Re), Re = 0, clearTimeout(_e);
  }
  function ne(re) {
    re.target.closest(".lane, .actions, .tools") || (qe = Re !== 0, le(), g(wt, !1), _t = 1, Ie = null, Ze = !re.target.closest(".frame"), Et.down(re));
  }
  function Ae(re) {
    if (re.pointerType !== "touch") return Fe();
    Et.up(re), (Et.moved() || qe) && (pe = performance.now() + Ke);
  }
  function De(re, ze) {
    performance.now() < pe || (re !== e(W) ? $e(re, ze.detail === 0) : nt && ze.detail !== 0 ? (clearTimeout(_e), _e = setTimeout(() => e(W) >= 0 && !e(Rt) && rt(), Ke)) : rt());
  }
  function it(re) {
    e(he).scale <= 1 || g(me, { x: re.clientX, y: re.clientY, gone: !1 }, !0);
  }
  function bt(re) {
    if (!e(me)) return;
    const [ze, Ue] = [re.clientX - e(me).x, re.clientY - e(me).y];
    !e(me).gone && Math.hypot(ze, Ue) < 4 || (g(he, io(e(he), ze, Ue, Ne(e(ue)), e(He))), g(me, { x: re.clientX, y: re.clientY, gone: !0 }, !0));
  }
  function Fe() {
    if (e(me)?.gone) {
      const re = (ze) => ze.stopPropagation();
      window.addEventListener("click", re, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", re, { capture: !0 }));
    }
    g(me, null);
  }
  const Oe = /* @__PURE__ */ q(() => r()[e(ue)]?.id);
  zt(() => {
    e(Oe), g(he, $r), g(me, null), g(wt, !1), le(), wn(() => e(ge).state) === "loading" && g(ce, null);
  });
  function ct({ x: re, y: ze }) {
    const Ue = (St) => {
      const Dt = Ne(St);
      return Math.hypot(Dt.x + Dt.w / 2 - re, Dt.y + Dt.h / 2 - ze);
    };
    return r().reduce((St, Dt, Vt) => Ue(Vt) < Ue(St) ? Vt : St, 0);
  }
  const vt = () => !mn || sw(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), kt = /* @__PURE__ */ q(() => {
    const re = e(he).scale * e(ke);
    if (e(Rt) || re <= 1.01 && (e(ue) < 0 || !vt())) return null;
    const { x: ze, y: Ue } = e(Ve), St = window.visualViewport, Dt = e(ue) < 0 ? ct({ x: ze + St.width / 2, y: Ue + St.height / 2 }) : e(ue);
    return e(Y)[Dt] && Hv(Math.max(e(Y)[Dt].w, e(Y)[Dt].h) * devicePixelRatio * re) ? r()[Dt].id : null;
  });
  zt(() => {
    const re = e(kt) ?? (e(ue) >= 0 && !e(Rt) && vt() ? e(Oe) : null);
    if (!re) return;
    const ze = setTimeout(() => g(ce, re, !0), e(kt) ? ye : xe);
    return () => clearTimeout(ze);
  }), zt(() => {
    e(kt) && g(tt, e(kt), !0);
  });
  const pt = 1e3;
  let J = /* @__PURE__ */ V(0), be = 0;
  function Be() {
    be = performance.now(), g(ge, { state: "failed" });
  }
  zt(() => {
    e(J);
    const re = e(ce), ze = wn(() => r().find((Dt) => Dt.id === re)?.s);
    if (g(Z, 0), g(ge, { state: null }), !ze) return;
    const Ue = new AbortController();
    let St = null;
    return g(ge, { state: "loading", share: null }), nw(qv(ze), (Dt) => !Ue.signal.aborted && g(ge, { state: "loading", share: Dt }), Ue.signal).then((Dt) => {
      Ue.signal.aborted || (Dt ? g(Je, St = URL.createObjectURL(Dt), !0) : g(ge, { state: "most" }));
    }).catch(() => Ue.signal.aborted || Be()), () => {
      Ue.abort(), g(Je, null), St && URL.revokeObjectURL(St);
    };
  }), bn(() => {
    const re = window.visualViewport, ze = () => {
      e(ke) !== re.scale && Ot(), g(ke, re.scale, !0), g(Ve, { x: re.offsetLeft, y: re.offsetTop });
    };
    ze();
    for (const Ue of ["resize", "scroll"]) re.addEventListener(Ue, ze);
    return () => {
      for (const Ue of ["resize", "scroll"]) re.removeEventListener(Ue, ze);
    };
  });
  function et(re, ze, Ue) {
    const St = re.id === s() || Ue === e(W) ? o() : l().get(re.id);
    return St ? Uc(
      {
        x: St.left - e(M),
        y: St.top - e(mt) - e(I),
        w: St.width,
        h: St.height
      },
      ze
    ) : null;
  }
  let gt = window.scrollY, mt = /* @__PURE__ */ V(0);
  zt(() => {
    o(), gt = window.scrollY;
  });
  let ut = /* @__PURE__ */ V(null);
  const At = /* @__PURE__ */ q(() => e(Q)?.id);
  zt(() => {
    const re = e(At);
    let ze = !0;
    const Ue = setTimeout(
      async () => {
        const St = await i()(re);
        ze && g(ut, St, !0);
      },
      90
    );
    return () => {
      ze = !1, clearTimeout(Ue);
    };
  });
  const Ce = 220, ht = 110, It = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Pt = /* @__PURE__ */ V(null), yt = null, Xt = 0;
  const Se = (re) => e(B)?.querySelectorAll(".frame")[re];
  function Ee() {
    yt?.cancel(), yt = null, g(Pt, null);
  }
  async function Le(re, ze) {
    const Ue = e(B).querySelector(".frames").getBoundingClientRect(), St = Se(re).getBoundingClientRect();
    if (Ee(), g(de, ze, !0), It() || (g(Pt, r()[re].id, !0), await Nr(), !e(
      B
      // closed meanwhile
    ))) return;
    const Dt = {
      x: St.left - Ue.left,
      y: St.top - Ue.top,
      w: St.width,
      h: St.height
    }, Vt = Se(re)?.animate({ transform: [Uc(Dt, e(Y)[re]) ?? "none", "none"] }, {
      duration: Ce,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Vt) return Ee();
    yt = Vt, Vt.onfinish = () => yt === Vt && Ee();
  }
  let Ge = !1;
  function $e(re, ze) {
    e(Rt) || (Ge = ze, Le(re, { id: r()[re].id, at: re }), e(B).focus({ preventScroll: !0 }));
  }
  async function rt() {
    const re = e(W);
    g(he, $r), await Le(re, null), Ge && e(B) && Se(re)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function ot(re) {
    const ze = e(W) + re;
    ze < 0 || ze >= r().length || (Ee(), g(de, { id: r()[ze].id, at: ze }, !0));
  }
  zt(() => {
    e(W), r().length < 2 && g(de, null), Nr().then(() => {
      document.activeElement === document.body && e(B)?.focus({ preventScroll: !0 });
    });
  });
  const Ht = 1600;
  let Ut = /* @__PURE__ */ V(!1), Tt = 0;
  function Ot() {
    g(Ut, !1), clearTimeout(Tt), Tt = setTimeout(() => g(Ut, !0), Ht);
  }
  const Mt = 220;
  let Rt = /* @__PURE__ */ V(!1), vn = 0;
  const zn = 2400, kn = /* @__PURE__ */ q(() => e(ge).state !== null && e(ge).state !== "loading");
  let Nn = /* @__PURE__ */ V(!1);
  zt(() => {
    if (!e(kn)) return;
    g(Nn, !0);
    const re = setTimeout(() => g(Nn, !1), zn);
    return () => {
      clearTimeout(re), g(Nn, !1);
    };
  });
  const hn = /* @__PURE__ */ q(() => e(ge).state !== null && e(he).scale * e(ke) > 1.01 && !e(Rt) && (e(ue) < 0 || e(Oe) === e(ce)) && (!e(kn) || e(Nn) || !e(Ut)));
  function Wt() {
    e(Rt) || (Ee(), g(he, $r), g(mt, window.scrollY - gt), g(Rt, !0), vn = setTimeout(T(), Mt));
  }
  function cn(re, ze = !1) {
    if (e(Rt)) return;
    if (e(W) < 0) {
      _()(re, ze);
      return;
    }
    const Ue = performance.now();
    ze && Ue - Xt < ht || (Xt = Ue, ot(re));
  }
  function Sa(re) {
    const ze = [...e(B).querySelectorAll("button:not(:disabled)")].filter((Dt) => Dt.checkVisibility({ visibilityProperty: !0 })), Ue = ze.indexOf(document.activeElement), St = Ue >= 0 || document.activeElement === e(B);
    (re.shiftKey ? Ue > 0 : St && Ue < ze.length - 1) || (re.preventDefault(), ze.at(re.shiftKey ? -1 : 0)?.focus());
  }
  function un(re) {
    if (!(re.altKey || re.ctrlKey || re.metaKey)) {
      if (re.key === "Tab") {
        Sa(re);
        return;
      }
      if (re.key === "Escape") {
        e(he).scale > 1 ? g(he, $r) : e(W) >= 0 && !e(Rt) ? rt() : Wt();
        return;
      }
      if ((re.key === "Enter" || re.key === " ") && re.target === e(B)) {
        if (re.preventDefault(), re.repeat || !e(D)) return;
        e(W) >= 0 ? rt() : $e(Math.max(0, e(G)), !1);
        return;
      }
      re.key !== "ArrowLeft" && re.key !== "ArrowRight" || (re.preventDefault(), cn(re.key === "ArrowLeft" ? -1 : 1, re.repeat));
    }
  }
  function $t(re) {
    if (!(re.button !== 0 || !e(B).contains(re.target))) {
      if (nt = re.pointerType === "touch", nt) return ne(re);
      re.target.closest(".frame.near") && it(re), re.target.closest(".frame, .lane, .actions") || Wt();
    }
  }
  bn(() => mo(Wt)), zt(() => e(W) >= 0 ? mo(() => !e(Rt) && rt()) : void 0), bn(() => (e(B)?.focus(), Ot(), () => {
    yt?.cancel(), le(), clearTimeout(Tt), clearTimeout(vn);
  }));
  var en = Vw();
  Ct("keydown", _n, un), Ct("pointerdown", _n, $t), Ct("pointermove", _n, (re) => (Ot(), re.pointerType === "touch" ? Et.move(re) : bt(re))), Ct("pointerup", _n, Ae), Ct("pointercancel", _n, (re) => (Et.cancel(re), Fe()));
  let aa, ra;
  var yn = f(en);
  let ua, ar;
  xt(yn, 31, r, (re) => re.id, (re, ze, Ue) => {
    var St = qw();
    let Dt, Vt;
    var dn = f(St);
    {
      var Fn = (pn) => {
        var Sn = Dw(), Bn = f(Sn);
        a(Bn, () => e(ze), () => e(Y)[e(Ue)], () => e(Ue) === e(G)), N(() => ve(Sn, "aria-label", e(Ue) === e(W) ? "Back to the whole stack" : `Enlarge photo ${e(Ue) + 1} of ${r().length}${e(Ue) === e(G) ? ", the cover" : ""}`)), X("click", Sn, (lr) => De(e(Ue), lr)), b(pn, Sn);
      }, or = (pn) => {
        var Sn = jw(), Bn = f(Sn);
        a(Bn, () => e(ze), () => e(Y)[e(Ue)], () => !0), b(pn, Sn);
      };
      K(dn, (pn) => {
        e(D) ? pn(Fn) : pn(or, -1);
      });
    }
    var Xr = h(dn, 2);
    {
      var ha = (pn) => {
        var Sn = Hw();
        let Bn;
        var lr = f(Sn);
        {
          var Vr = (Ea) => {
            var y = Fw(), P = f(y);
            Il(P), b(Ea, y);
          }, Gs = (Ea) => {
            var y = Bw(), P = f(y);
            Il(P), X("click", y, () => d()("cover", e(ze))), b(Ea, y);
          };
          K(lr, (Ea) => {
            e(Ue) === e(G) ? Ea(Vr) : Ea(Gs, -1);
          });
        }
        var Er = h(lr, 2);
        N(() => Bn = Ye(Sn, 1, "tools svelte-5g1i2z", null, Bn, {
          small: e(Y)[e(Ue)].w < 264,
          tiny: e(Y)[e(Ue)].w < 130
        })), X("click", Er, () => d()("remove", e(ze))), b(pn, Sn);
      };
      K(Xr, (pn) => {
        e(D) && u() && pn(ha);
      });
    }
    N(
      (pn, Sn) => {
        Dt = Ye(St, 1, "frame svelte-5g1i2z", null, Dt, pn), Vt = Jt(St, "", Vt, Sn);
      },
      [
        () => ({
          cover: e(Ue) === e(G),
          large: e(Ue) === e(W),
          top: e(ze).id === e(Pt),
          near: e(Ue) === e(ue) && e(he).scale > 1,
          eased: e(Ue) === e(ue) && e(wt),
          held: e(Ue) === e(ue) && e(me) !== null,
          flies: e(Ue) === e(G) || l().has(e(ze).id) || e(Rt) && e(Ue) === e(W)
        }),
        () => ({
          left: `${e(Y)[e(Ue)].x ?? ""}px`,
          top: `${e(Y)[e(Ue)].y ?? ""}px`,
          width: `${e(Y)[e(Ue)].w ?? ""}px`,
          height: `${e(Y)[e(Ue)].h ?? ""}px`,
          "--flight": et(e(ze), e(Y)[e(Ue)], e(Ue)),
          scale: e(Ue) === e(ue) && e(he).scale > 1 ? e(he).scale : null,
          translate: e(Ue) === e(ue) && e(he).scale > 1 ? `${e(he).x}px ${e(he).y}px` : null
        })
      ]
    ), Vh(St, () => $0, () => ({ duration: e(W) >= 0 || It() ? 0 : 220 })), b(re, St);
  });
  var Xn = h(yn, 2);
  let je;
  var wa = f(Xn);
  {
    var jr = (re) => {
      var ze = Uw(), Ue = f(ze);
      N(() => L(Ue, e(te))), b(re, ze);
    };
    K(wa, (re) => {
      e(D) && re(jr);
    });
  }
  var Fr = h(wa, 2), kr = f(Fr), da = h(Fr, 2);
  {
    var Br = (re) => {
      var ze = Ww(), Ue = Xe(ze);
      let St;
      var Dt = f(Ue);
      Il(Dt);
      var Vt = h(Dt, 1, !0), dn = h(Ue, 2), Fn = f(dn);
      N(() => {
        St = Ye(Ue, 1, "crown svelte-5g1i2z", null, St, { on: e(W) === e(G) }), ve(Ue, "aria-disabled", e(W) === e(G)), L(Vt, e(W) === e(G) ? "Cover" : "Make cover"), L(Fn, e(j) ? "Take out" : "Take out of stack");
      }), X("click", Ue, () => e(W) !== e(G) && d()("cover", e(Q))), X("click", dn, () => d()("remove", e(Q))), b(re, ze);
    }, Sr = (re) => {
      var ze = Yw(), Ue = h(f(ze)), St = f(Ue);
      N(
        (Dt) => {
          ze.disabled = !e(ut)?.day, L(St, Dt);
        },
        [() => e(ut)?.day ? ft(e(ut).count) : ""]
      ), X("click", ze, () => c()(s())), b(re, ze);
    };
    K(da, (re) => {
      e(W) >= 0 && u() ? re(Br) : c() && re(Sr, 1);
    });
  }
  var rr = h(da, 2);
  {
    var ms = (re) => {
      var ze = Kw();
      N(() => ve(ze, "title", e(D) && e(W) < 0 ? "Show the cover in its folder" : null)), X("click", ze, () => m()(e(Q))), b(re, ze);
    };
    K(rr, (re) => {
      m() && !(e(j) && e(W) >= 0) && re(ms);
    });
  }
  var Hr = h(rr, 2);
  {
    var qr = (re) => {
      var ze = Gw(), Ue = f(ze);
      N(() => L(Ue, S() ? "Put back" : "Take out")), X("click", ze, () => x()(e(Q))), b(re, ze);
    };
    K(Hr, (re) => {
      x() && (!e(D) || e(W) >= 0) && re(qr);
    });
  }
  var sr = h(Hr, 2);
  {
    var Ur = (re) => {
      var ze = Xw(), Ue = f(ze);
      N(() => L(Ue, e(D) ? "Reset stack" : "Put back in stack")), X("click", ze, () => d()("reset")), b(re, ze);
    }, Ks = /* @__PURE__ */ q(() => e(W) < 0 && u() && (e(D) || mw(u())));
    K(sr, (re) => {
      e(Ks) && re(Ur);
    });
  }
  Rn(Xn, (re) => Pn?.(re));
  var Wr = h(Xn, 2);
  fw(Wr, iv(() => e(ge), {
    get shown() {
      return e(hn);
    },
    get corner() {
      return e(Ve);
    },
    get pinch() {
      return e(ke);
    }
  }));
  var Wa = h(Wr, 2);
  let Ma, Yr;
  var fa = f(Wa);
  Rn(fa, (re) => Pn?.(re));
  var Mr = h(Wa, 2);
  let Kr, Gr;
  var tn = f(Mr);
  Rn(tn, (re) => Pn?.(re));
  var Ia = h(Mr, 2);
  let Qn;
  var Ya = f(Ia);
  Rn(Ya, (re) => Pn?.(re)), Gn(en, (re) => g(B, re), () => e(B)), N(
    (re) => {
      aa = Ye(en, 1, "glass pane svelte-5g1i2z", null, aa, {
        resting: e(Ut),
        leaving: e(Rt),
        still: v(),
        fixing: p()
      }), ve(en, "aria-label", e(H)), ra = Jt(en, "", ra, {
        "--leave": "220ms",
        "touch-action": e(ke) > 1.01 ? "auto" : "none"
      }), ua = Ye(yn, 1, "frames svelte-5g1i2z", null, ua, { one: e(W) >= 0, moving: e(Pt) !== null }), ar = Jt(yn, "", ar, { inset: `${e(I) ?? ""}px ${e(M) ?? ""}px 84px` }), je = Ye(Xn, 1, "glass actions svelte-5g1i2z", null, je, { narrow: e(j) }), L(kr, re), Ma = Ye(Wa, 1, "lane svelte-5g1i2z", null, Ma, { narrow: e(j) }), Yr = Jt(Wa, "", Yr, {
        width: "44px",
        left: `${(e(j) ? e(M) : (e(M) - z) / 2) ?? ""}px`
      }), ve(fa, "title", `${e(W) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ve(fa, "aria-label", e(W) >= 0 ? "Previous in this stack" : "Previous"), fa.disabled = e(W) >= 0 ? e(W) === 0 : !w(), Kr = Ye(Mr, 1, "lane svelte-5g1i2z", null, Kr, { narrow: e(j) }), Gr = Jt(Mr, "", Gr, {
        width: "44px",
        right: `${(e(j) ? e(M) : (e(M) - z) / 2) ?? ""}px`
      }), ve(tn, "title", `${e(W) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ve(tn, "aria-label", e(W) >= 0 ? "Next in this stack" : "Next"), tn.disabled = e(W) >= 0 ? e(W) === r().length - 1 : !k(), Qn = Jt(Ia, "", Qn, {
        width: "44px",
        right: `${(e(j) ? e(M) : (e(M) - z) / 2) ?? ""}px`
      }), ve(Ya, "title", e(W) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(ut)?.day ? mr(e(ut).day, e(j) ? "short" : "long") : ""
    ]
  ), Ct("wheel", en, Qe), X("click", fa, () => cn(-1)), X("click", tn, () => cn(1)), X("click", Ya, Wt), Ir(en, "clientWidth", (re) => g(R, re)), Ir(en, "clientHeight", (re) => g(C, re)), b(n, en), Ft();
}
Bt(["click"]);
var Zw = /* @__PURE__ */ E('<span class="err svelte-uzy12d"> </span>'), Qw = /* @__PURE__ */ E('<span class="muted svelte-uzy12d"> </span>'), $w = /* @__PURE__ */ E(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), e_ = /* @__PURE__ */ E('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function t_(n, t) {
  jt(t, !0);
  let a = /* @__PURE__ */ V(null), r = /* @__PURE__ */ V(!1), s = /* @__PURE__ */ V(null);
  async function o() {
    g(r, !0), g(s, null);
    try {
      g(a, await Yt.probe(), !0);
    } catch (v) {
      g(s, String(v), !0);
    } finally {
      g(r, !1);
    }
  }
  var l = e_(), i = f(l), c = f(i), u = h(i, 2);
  {
    var d = (v) => {
      var w = Zw(), k = f(w);
      N(() => L(k, e(s))), b(v, w);
    }, p = (v) => {
      var w = ta(), k = Xe(w);
      {
        var _ = (x) => {
          var S = Qw(), T = f(S);
          N(
            (R) => L(T, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${R ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), b(x, S);
        }, m = (x) => {
          var S = $w(), T = f(S), R = f(T), C = h(T, 2), A = f(C);
          N(
            (z) => {
              L(R, z), L(A, e(a).command);
            },
            [() => ft(e(a).worklist)]
          ), b(x, S);
        };
        K(k, (x) => {
          e(a).worklist === 0 ? x(_) : x(m, -1);
        });
      }
      b(v, w);
    };
    K(u, (v) => {
      e(s) ? v(d) : e(a) && v(p, 1);
    });
  }
  N(() => {
    i.disabled = e(r), L(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), X("click", i, o), b(n, l), Ft();
}
Bt(["click"]);
var n_ = /* @__PURE__ */ E("<button> </button>"), a_ = /* @__PURE__ */ E('<p class="bad svelte-1xjbga"> </p>'), r_ = /* @__PURE__ */ E('<p class="muted svelte-1xjbga"> </p>'), s_ = /* @__PURE__ */ Zn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), o_ = /* @__PURE__ */ Zn('<path d="m4 4 8 8M12 4l-8 8"></path>'), l_ = /* @__PURE__ */ Zn('<circle cx="8" cy="8"></circle>'), i_ = /* @__PURE__ */ E('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), c_ = /* @__PURE__ */ E('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), u_ = /* @__PURE__ */ E(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), d_ = /* @__PURE__ */ E('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function f_(n, t) {
  jt(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(!1), o = /* @__PURE__ */ V(null), l = /* @__PURE__ */ V(null), i = /* @__PURE__ */ V(null);
  const c = /* @__PURE__ */ q(() => e(r)?.state === "running"), u = /* @__PURE__ */ q(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ q(() => e(r)?.steps.find((Q) => Q.state === "failed"));
  zt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function p() {
    try {
      const Q = await Yt.rebuildStatus();
      g(r, Q, !0), g(o, null), Q.state === "done" && Q.started_at !== e(i) && (g(i, Q.started_at, !0), t.oncomplete?.());
    } catch (Q) {
      g(o, String(Q), !0);
    }
  }
  bn(() => {
    p();
  }), zt(() => {
    if (!e(c)) return;
    const Q = setInterval(p, 700);
    return () => clearInterval(Q);
  });
  async function v() {
    g(s, !0), g(o, null);
    try {
      g(r, await Yt.rebuild(), !0);
    } catch (Q) {
      g(o, String(Q), !0);
    }
  }
  var w = d_(), k = Xe(w), _ = f(k), m = f(_), x = h(_, 2);
  {
    var S = (Q) => {
      var ye = n_();
      let xe;
      var ue = f(ye);
      N(() => {
        xe = Ye(ye, 1, "link svelte-1xjbga", null, xe, { bad: e(r).state === "failed" }), L(ue, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), X("click", ye, () => g(s, !0)), b(Q, ye);
    };
    K(x, (Q) => {
      e(r) && e(r).state !== "idle" && Q(S);
    });
  }
  var T = h(k, 2), R = f(T), C = f(R), A = f(C), z = h(C, 2);
  {
    var j = (Q) => {
      var ye = a_(), xe = f(ye);
      N(() => L(xe, e(o))), b(Q, ye);
    };
    K(z, (Q) => {
      e(o) && Q(j);
    });
  }
  var I = h(z, 2), M = f(I);
  {
    var D = (Q) => {
      var ye = fn();
      N(() => L(ye, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), b(Q, ye);
    }, H = (Q) => {
      var ye = fn("The grid now matches your rules.");
      b(Q, ye);
    }, G = (Q) => {
      var ye = fn("This can take a few minutes. You can close this and it carries on.");
      b(Q, ye);
    };
    K(M, (Q) => {
      e(r)?.state === "failed" ? Q(D) : e(r)?.state === "done" ? Q(H, 1) : e(c) && Q(G, 2);
    });
  }
  var B = h(I, 2);
  {
    var ae = (Q) => {
      var ye = r_(), xe = f(ye);
      N(() => L(xe, e(r).error)), b(Q, ye);
    };
    K(B, (Q) => {
      e(r)?.state === "failed" && Q(ae);
    });
  }
  var ie = h(B, 2);
  xt(ie, 21, () => e(r)?.steps ?? [], Fa, (Q, ye) => {
    var xe = c_(), ue = f(xe), he = f(ue), ke = f(he);
    {
      var Ve = (Ke) => {
        var lt = s_();
        b(Ke, lt);
      }, Z = (Ke) => {
        var lt = o_();
        b(Ke, lt);
      }, me = (Ke) => {
        var lt = l_();
        N(() => ve(lt, "r", e(ye).state === "running" ? 4 : 2)), b(Ke, lt);
      };
      K(ke, (Ke) => {
        e(ye).state === "done" ? Ke(Ve) : e(ye).state === "failed" ? Ke(Z, 1) : Ke(me, -1);
      });
    }
    var ce = h(ue, 2), ge = f(ce), Je = h(ge), tt = f(Je), He = h(ce, 2), Ne = f(He), Qe = h(He, 2);
    {
      var Te = (Ke) => {
        var lt = i_(), _t = h(f(lt), 2), Ie = f(_t);
        N(
          (Ze) => {
            lt.open = e(ye).state === "failed", L(Ie, Ze);
          },
          [() => e(ye).log.join(`
`)]
        ), b(Ke, lt);
      };
      K(Qe, (Ke) => {
        e(ye).log.length && Ke(Te);
      });
    }
    N(() => {
      Ye(xe, 1, hl(e(ye).state), "svelte-1xjbga"), L(ge, a[e(ye).name] ?? e(ye).name), L(tt, `, ${e(ye).state ?? ""}`), L(Ne, e(ye).seconds === null ? "" : e(ye).seconds + " s");
    }), b(Q, xe);
  });
  var $ = h(ie, 2);
  {
    var ee = (Q) => {
      var ye = u_(), xe = h(f(ye), 6), ue = f(xe);
      N(() => L(ue, `python -m photolib.restore_state ${e(u) ?? ""}`)), b(Q, ye);
    };
    K($, (Q) => {
      e(u) && Q(ee);
    });
  }
  var de = h($, 2), W = f(de), Y = f(W), te = h(W, 2);
  dl(te, !0), Gn(T, (Q) => g(l, Q), () => e(l)), N(() => {
    _.disabled = e(c), L(m, e(c) ? "Applying…" : "Apply to grid"), L(A, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), L(Y, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), X("click", _, v), Ct("close", T, () => g(s, !1)), X("click", T, (Q) => Q.target === e(l) && g(s, !1)), X("click", te, () => g(s, !1)), b(n, w), Ft();
}
Bt(["click"]);
var h_ = /* @__PURE__ */ E('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Yc = /* @__PURE__ */ E("<option> </option>"), v_ = /* @__PURE__ */ E('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), p_ = /* @__PURE__ */ E('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function g_(n, t) {
  jt(t, !0);
  let a = se(t, "candidate", 3, null), r = se(t, "saving", 3, !1), s = se(t, "counts", 3, null), o = se(t, "busy", 3, !1);
  const l = [
    "dir_segment",
    "dir_under",
    "ext",
    "root",
    "kind",
    "width",
    "height",
    "long_edge",
    "camera",
    "dims"
  ], i = {
    dir_segment: ["="],
    dir_under: ["="],
    ext: ["=", "in"],
    root: ["=", "in"],
    kind: ["=", "in", "is null"],
    width: ["=", "<=", ">", "is null"],
    height: ["=", "<=", ">", "is null"],
    long_edge: ["=", "<=", ">", "is null"],
    camera: ["="],
    dims: ["="]
  }, c = {
    dir_segment: "Folder name",
    dir_under: "Folder and below",
    ext: "File type",
    root: "Top folder",
    kind: "Kind",
    width: "Width",
    height: "Height",
    long_edge: "Long side",
    camera: "Camera info (1 yes, 0 no)",
    dims: "Exact size"
  }, u = {
    "=": "is",
    in: "is one of",
    "<=": "at most",
    ">": "over",
    "is null": "is unknown"
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), p = /* @__PURE__ */ q(() => a() ? i[a().column] ?? ["="] : ["="]), v = /* @__PURE__ */ q(() => !!a() && a().op !== "is null"), w = /* @__PURE__ */ q(() => (a()?.decision ?? "exclude") === "exclude"), k = /* @__PURE__ */ q(() => {
    if (!s())
      return o() ? "Counting…" : e(w) ? "Excludes these files." : "Keeps these files.";
    const R = s().candidate_excluded_paths - s().excluded_paths, C = na(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!R) return "Changes nothing with your current rules.";
    const A = `${ft(Math.abs(R))} ${Math.abs(R) === 1 ? "file" : "files"} (${C})`;
    return R > 0 ? `Excludes ${A} more.` : `Brings back ${A}.`;
  });
  function _(R, C) {
    const A = { ...a(), [R]: C };
    if (R === "column") {
      const z = i[C] ?? ["="];
      z.includes(A.op) || (A.op = z[0]), A.value = d.has(C) ? 0 : "";
    }
    R === "op" && C === "is null" && (A.value = null), R === "value" && d.has(A.column) && (A.value = Number(C) || 0), t.onedit(A);
  }
  var m = ta(), x = Xe(m);
  {
    var S = (R) => {
      var C = h_(), A = f(C), z = f(A), j = h(A, 2);
      N((I) => L(z, `Showing ${I ?? ""}.`), [() => tl(a()).toLowerCase()]), X("click", j, function(...I) {
        t.onclear?.apply(this, I);
      }), b(R, C);
    }, T = (R) => {
      var C = p_(), A = f(C), z = f(A), j = f(z);
      j.value = j.__value = "exclude";
      var I = h(j);
      I.value = I.__value = "include";
      var M;
      zo(z);
      var D = h(z, 2);
      xt(D, 21, () => l, Fa, (Z, me) => {
        var ce = Yc(), ge = f(ce), Je = {};
        N(() => {
          L(ge, c[e(me)]), Je !== (Je = e(me)) && (ce.value = (ce.__value = e(me)) ?? "");
        }), b(Z, ce);
      });
      var H;
      zo(D);
      var G = h(D, 2);
      xt(G, 21, () => e(p), Fa, (Z, me) => {
        var ce = Yc(), ge = f(ce), Je = {};
        N(() => {
          L(ge, u[e(me)]), Je !== (Je = e(me)) && (ce.value = (ce.__value = e(me)) ?? "");
        }), b(Z, ce);
      });
      var B;
      zo(G);
      var ae = h(G, 2);
      {
        var ie = (Z) => {
          var me = v_();
          N(() => vr(me, a().value ?? "")), X("input", me, (ce) => _("value", ce.currentTarget.value)), b(Z, me);
        };
        K(ae, (Z) => {
          e(v) && Z(ie);
        });
      }
      var $ = h(ae, 2), ee = f($);
      ee.value = ee.__value = "end";
      var de = h(ee);
      de.value = de.__value = "0";
      var W;
      zo($);
      var Y = h(A, 2), te = f(Y), Q = f(te), ye = f(Q), xe = h(Q, 2), ue = f(xe), he = h(te, 2), ke = f(he), Ve = h(he, 2);
      N(
        (Z, me, ce) => {
          M !== (M = a().decision ?? "exclude") && (z.value = (z.__value = a().decision ?? "exclude") ?? "", so(z, a().decision ?? "exclude")), H !== (H = a().column) && (D.value = (D.__value = a().column) ?? "", so(D, a().column)), B !== (B = a().op) && (G.value = (G.__value = a().op) ?? "", so(G, a().op)), W !== (W = Z) && ($.value = ($.__value = Z) ?? "", so($, Z)), L(ye, e(k)), ve(xe, "title", me), L(ue, ce), he.disabled = r(), L(ke, r() ? "Saving…" : e(w) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => $g(a()),
          () => tl(a())
        ]
      ), X("change", z, (Z) => _("decision", Z.currentTarget.value)), X("change", D, (Z) => _("column", Z.currentTarget.value)), X("change", G, (Z) => _("op", Z.currentTarget.value)), X("change", $, (Z) => _("at", Z.currentTarget.value)), X("click", he, function(...Z) {
        t.onconfirm?.apply(this, Z);
      }), X("click", Ve, function(...Z) {
        t.onclear?.apply(this, Z);
      }), b(R, C);
    };
    K(x, (R) => {
      a() && t.screen.rule === !1 ? R(S) : a() && R(T, 1);
    });
  }
  b(n, m), Ft();
}
Bt(["click", "change", "input"]);
var m_ = /* @__PURE__ */ E('<span class="svelte-aof9c2"> </span>'), w_ = /* @__PURE__ */ E('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), __ = /* @__PURE__ */ E('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), b_ = /* @__PURE__ */ E('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function y_(n, t) {
  jt(t, !0);
  let a = se(t, "rules", 19, () => []), r = se(t, "unmatched", 3, null), s = se(t, "busy", 3, !1);
  var o = b_(), l = f(o), i = h(f(l));
  {
    var c = (_) => {
      var m = m_(), x = f(m);
      N(() => L(x, a().length)), b(_, m);
    };
    K(i, (_) => {
      a().length && _(c);
    });
  }
  var u = h(l, 2), d = f(u), p = h(u, 2), v = f(p);
  xt(v, 19, a, (_) => _.id, (_, m, x) => {
    var S = w_(), T = f(S), R = f(T), C = h(T, 2), A = f(C), z = h(C, 2);
    let j;
    var I = f(z), M = h(z, 2), D = f(M), H = h(M, 2), G = f(H), B = h(G, 2), ae = h(B, 2);
    N(
      (ie, $, ee) => {
        L(R, e(x) + 1), ve(C, "title", e(m).predicate), L(A, ie), j = Ye(z, 1, "dec svelte-aof9c2", null, j, { exclude: e(m).decision === "exclude" }), L(I, e(m).decision === "exclude" ? "Exclude" : "Keep"), L(D, `${$ ?? ""} files · ${ee ?? ""}`), G.disabled = s() || e(x) === 0, ve(G, "aria-label", `Move rule ${e(x) + 1} up`), B.disabled = s() || e(x) === a().length - 1, ve(B, "aria-label", `Move rule ${e(x) + 1} down`), ae.disabled = s(), ve(ae, "aria-label", `Delete rule ${e(x) + 1}`);
      },
      [
        () => tl(e(m).term),
        () => ft(e(m).paths),
        () => na(e(m).bytes)
      ]
    ), X("click", G, () => t.onmove(e(m), e(x) - 1)), X("click", B, () => t.onmove(e(m), e(x) + 1)), X("click", ae, () => t.ondelete(e(m))), b(_, S);
  });
  var w = h(v, 2);
  {
    var k = (_) => {
      var m = __(), x = h(f(m), 6), S = f(x);
      N((T, R) => L(S, `${T ?? ""} files · ${R ?? ""}`), [
        () => ft(r().paths),
        () => na(r().bytes)
      ]), b(_, m);
    };
    K(w, (_) => {
      r() && _(k);
    });
  }
  N(() => L(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), b(n, o), Ft();
}
Bt(["click"]);
function sl(n) {
  return n.k ?? n.s;
}
function ys(n) {
  const t = n.m ?? [n];
  return {
    key: sl(n),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function x_(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || k_(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function k_(n, t) {
  return n.length === t.length && n.every((a, r) => a === t[r]);
}
function Kc(n, t) {
  const a = n.filter((r) => r.key !== t.key);
  return a.length === n.length ? [...n, t] : a;
}
function Dl(n, t, a) {
  if (!a) {
    const s = new Set(t.map((o) => o.key));
    return n.filter((o) => !s.has(o.key));
  }
  const r = new Set(n.map((s) => s.key));
  return [...n, ...t.filter((s) => !r.has(s.key))];
}
function S_(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function M_(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${cf(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function cf(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function E_(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return M_(n) + `
` + a;
}
function T_() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  const c = (u) => Yn(n[u.from]) !== Yn(n[0]);
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(u, d, p, v, w = null, k = !1, _ = Ys) {
      (!(d === r && p === s && w === o && k === l && _ === i) || u[0] !== n[0] || u.length < a) && (t = [], a = 0, r = d, s = p, o = w, l = k, i = _), n = u, !(r <= 0) && (a = Uo(t, n, a, r, v, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(u) {
      const d = Vn(t, u, u);
      if (!d) return;
      const p = t[d[0]];
      return c(p) ? null : Dr(n, p.from, o);
    },
    /** Every month of the first part and how far down it starts: `{day, top}`. */
    months: () => t.filter((u) => !c(u)).flatMap(
      (u) => (u.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: u.top - u.lead }))
    ),
    /** The row an item is in. */
    rowOf: (u) => t[uf(t, u)],
    /** The first item whose whole row is below `y`. */
    firstBelow(u) {
      const d = Vn(t, u, u);
      if (!d) return -1;
      const p = t[d[0]];
      return (p.top < u ? t[d[0] + 1] ?? p : p).from;
    },
    step: (u, d, p, v) => A_({ rows: t, items: n, width: r, look: s }, u, d, p, v)
  };
}
function uf(n, t) {
  let a = 0, r = n.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    n[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function A_({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const c = n[n.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = uf(n, s);
  let p;
  if (o === "ArrowUp") p = d - 1;
  else if (o === "ArrowDown") p = d + 1;
  else if (o === "PageUp") p = Math.min(d - 1, m(n[d].top - l));
  else if (o === "PageDown") p = Math.max(d + 1, m(n[d].top + l));
  else return null;
  const v = wr(n[d], t, a, r)[s - n[d].from], w = i ?? v.x + v.w / 2;
  if (p < 0 || p >= n.length) return { at: s, goal: w };
  const k = (x) => Math.max(x.x - w, w - x.x - x.w, 0);
  return { at: wr(n[p], t, a, r).reduce(
    (x, S) => k(S) < k(x) ? S : x
  ).index, goal: w };
  function m(x) {
    return Vn(n, x, x)[0];
  }
}
function R_(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: _, top: m }, x) => {
    if (!_) return;
    const S = _.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: _, top: m, end: Math.max(m, Math.min(t, n[x + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((_) => _.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const p = d ? s.find((_) => _.year === r) ?? s[0] : null, v = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let w = Math.max(0, Math.floor((a - v) / 2));
  return { rungs: s.map((_) => {
    const m = { year: _.year, y: w, tall: u + (_ === p ? 12 * c : 0), slots: Array(12).fill(null) }, x = _ === p ? c : Math.max(0, u - c) / 12;
    for (const S of _.held) {
      const T = Number(S.day.slice(5, 7)) - 1, R = l ? 11 - T : T;
      m.slots[R] = { ...S, y: w + c + R * x, tall: x };
    }
    return w += m.tall, m;
  }), pitch: c, named: d, newest: l };
}
function jl({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var P_ = /* @__PURE__ */ E("<b> </b>"), z_ = /* @__PURE__ */ E("<div><span> </span> <!></div>"), O_ = /* @__PURE__ */ E('<div role="presentation" aria-hidden="true"></div>');
function C_(n, t) {
  jt(t, !0);
  let a = se(t, "months", 19, () => []), r = se(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ V(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ V(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ V(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ V(!1), u = /* @__PURE__ */ V(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ V(
    null
    // the year that is open
  );
  const p = /* @__PURE__ */ q(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), v = /* @__PURE__ */ q(() => R_(a(), e(p), e(l), e(d))), w = /* @__PURE__ */ q(() => e(v).rungs), k = /* @__PURE__ */ q(() => e(i) === null || !e(w).length ? null : jl(e(v), e(i))), _ = /* @__PURE__ */ q(() => {
    const D = Array.from({ length: 12 }, (H, G) => wp(`2001-${String(G + 1).padStart(2, "0")}-01`).name[0]);
    return e(v).newest ? D.reverse() : D;
  });
  zt(() => {
    const D = e(o)?.slice(0, 4);
    if (e(c) || !D) return;
    const H = setTimeout(() => g(d, D, !0), s);
    return () => clearTimeout(H);
  });
  let m = null;
  zt(() => {
    r() || !a().length || (m = null, wn(S));
  });
  function x({ day: D, top: H }) {
    window.scrollTo(0, H), m = { day: D, y: window.scrollY }, S();
  }
  function S() {
    m?.y !== window.scrollY && (m = null);
    const D = m ? m.day : t.dayAt(window.scrollY);
    D !== void 0 && D?.slice(0, 7) !== e(o)?.slice(0, 7) && g(o, D, !0), e(o) && g(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  zt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), bn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const T = (D) => Math.max(0, Math.min(e(l), D.clientY - D.currentTarget.getBoundingClientRect().top));
  function R(D) {
    D.button !== 0 || !e(w).length || (D.preventDefault(), D.currentTarget.setPointerCapture(D.pointerId), g(c, !0), g(i, T(D), !0), x(jl(e(v), e(i))));
  }
  function C(D) {
    const H = e(i);
    g(i, T(D), !0), e(c) && e(i) !== H && x(jl(e(v), e(i)));
  }
  function A(D) {
    g(c, !1), g(i, null), D.pointerType !== "mouse" && g(u, !1);
  }
  function z() {
    e(c) || (g(u, !1), g(i, null));
  }
  var j = O_();
  let I, M;
  xt(j, 21, () => a().length > 1 ? e(w) : [], (D) => D.year, (D, H) => {
    const G = /* @__PURE__ */ q(() => e(o)?.startsWith(e(H).year));
    var B = z_();
    let ae, ie;
    var $ = f(B);
    let ee;
    var de = f($), W = h($, 2);
    xt(W, 17, () => e(H).slots, Fa, (Y, te, Q) => {
      var ye = P_();
      let xe;
      Jt(ye, "", {}, { "--slot": Q + 1 });
      var ue = f(ye);
      N(
        (he) => {
          xe = Ye(ye, 1, "svelte-13u5rpl", null, xe, he), L(ue, e(te) ? e(_)[Q] : "");
        },
        [
          () => ({
            none: !e(te),
            here: e(G) && e(te)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(te) && e(te).day === e(k)?.day
          })
        ]
      ), b(Y, ye);
    }), N(
      (Y, te) => {
        ae = Ye(B, 1, "rung svelte-13u5rpl", null, ae, { open: e(v).named && e(H).year === e(d) }), ie = Jt(B, "", ie, { "--y": `${e(H).y ?? ""}px` }), ee = Ye($, 1, "svelte-13u5rpl", null, ee, Y), L(de, te);
      },
      [
        () => ({
          here: e(G),
          aim: e(k)?.day.startsWith(e(H).year)
        }),
        () => e(H).year.slice(2)
      ]
    ), b(D, B);
  }), N(() => {
    I = Ye(j, 1, "edge svelte-13u5rpl", null, I, { using: e(u) }), ve(j, "hidden", r()), M = Jt(j, "", M, { "--pitch": `${e(v).pitch ?? ""}px` });
  }), Ct("pointerenter", j, () => g(u, !0)), X("pointerdown", j, R), X("pointermove", j, C), X("pointerup", j, A), Ct("pointercancel", j, A), Ct("pointerleave", j, z), Ir(j, "clientHeight", (D) => g(l, D)), b(n, j), Ft();
}
Bt(["pointerdown", "pointermove", "pointerup"]);
const rs = 640, L_ = rs * rs / 2, ur = 32, Gc = 24, Xc = 8, N_ = 3, I_ = 15e3, D_ = 2, j_ = 4, F_ = 80;
function B_(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let p = [], v = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set(), _ = 0, m = 0, x = 0, S = 0, T = !1, R = !1;
  function C(H) {
    if (!R) {
      p = H.slice(0, ur * (T ? s.length : Gc)), v = new Set(p);
      for (let G = p.length - 1; G >= 0; G--) {
        const B = o.get(p[G]);
        B !== void 0 && (o.delete(p[G]), o.set(p[G], B));
      }
      A();
    }
  }
  function A() {
    const H = performance.now();
    for (; !R && x < N_ && u.length < Xc * 2; ) {
      const G = [];
      for (const B of p)
        if (!(o.has(B) || i.has(B) || H - (c.get(B) ?? -1 / 0) < I_) && G.push(B) === Xc)
          break;
      if (!G.length) return;
      for (const B of G) i.add(B);
      z(G);
    }
  }
  async function z(H) {
    x++;
    try {
      const G = await fetch("/g?l=" + H.join("."));
      if (!G.ok) throw new Error(String(G.status));
      const B = new Uint8Array(await G.arrayBuffer());
      let ae = H.length;
      H.forEach((ie, $) => {
        if (B[$] !== 1) {
          c.set(ie, performance.now()), i.delete(ie);
          return;
        }
        u.push({ hash: ie, data: B.subarray(ae, ae += L_) });
      });
    } catch {
      for (const G of H)
        c.set(G, performance.now()), i.delete(G);
    }
    x--, !R && (u.length && !S && (S = requestAnimationFrame(M)), A());
  }
  function j() {
    for (; !T; ) I();
    if (l.length) return l.pop();
    for (const [H, G] of o)
      if (!(v.has(H) || w.has(H)))
        return o.delete(H), G;
    return null;
  }
  function I() {
    const H = n.createTexture();
    if (n.bindTexture(r, H), n.texStorage3D(r, 1, t, rs, rs, ur), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(H), T = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const G = s.push(H) * ur - ur;
    for (let B = ur - 1; B >= 0; B--) l.push(G + B);
    T = s.length === Gc;
  }
  function M() {
    if (S = 0, R) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const H = performance.now() + 2;
    for (; u.length && d.length < j_ && performance.now() < H; ) {
      for (let G = 0; G < D_ && u.length; ) {
        const { hash: B, data: ae } = u.shift();
        if (i.delete(B), !v.has(B)) continue;
        const ie = j();
        if (ie === null) {
          c.set(B, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(ie / ur)]), n.compressedTexSubImage3D(r, 0, 0, 0, ie % ur, rs, rs, 1, t, ae), o.set(B, ie), k.add(B), G++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (S = requestAnimationFrame(M)), k.size && !m && (m = setTimeout(D, Math.max(0, _ + F_ - performance.now()))), A();
  }
  function D() {
    m = 0, _ = performance.now();
    const H = k;
    k = /* @__PURE__ */ new Set(), a(H);
  }
  return {
    SIDE: rs,
    want: C,
    /** Where a photograph's is, or null. */
    find(H) {
      const G = o.get(H);
      return G === void 0 ? null : { texture: s[Math.floor(G / ur)], layer: G % ur };
    },
    /** These stay where they are until something else is pinned. */
    pin(H) {
      w = H;
    },
    stop() {
      R = !0, cancelAnimationFrame(S), clearTimeout(m), u.length = 0, o.clear();
    }
  };
}
const Rr = 256, Vc = Rr * Rr / 2, H_ = 0.9, xs = 256, q_ = 128, U_ = 64, Jc = 2, W_ = 2, Y_ = 5e3, K_ = 8, G_ = 16, X_ = 4, V_ = 5, Zc = 1, Qc = [4, 4, 4, 4, 3, 2], Fl = 21, Ji = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, J_ = 12, Z_ = `#version 300 es
layout(location=0) in vec4 here; // x y w h
layout(location=1) in vec4 there;
layout(location=2) in vec4 crops; // u and v scale, here and there
layout(location=3) in vec4 look; // layer, radius, how deep in its stack or -1, fade
layout(location=4) in vec3 flat_;
layout(location=5) in vec2 parts; // how much of its height is drawn, here and there
uniform vec2 size;
uniform float from; // how far down each arrangement is
uniform float to;
uniform float turn; // how far on the way there, 0 to 1
uniform float spread; // above 0, shadows are being drawn and not photographs
flat out float seen;
out vec3 at;
out vec2 spot;
flat out vec2 extent;
flat out float radius;
flat out vec3 colour;
flat out float deep;
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  vec4 box = mix(here + vec4(0.0, from, 0.0, 0.0), there + vec4(0.0, to, 0.0, 0.0), turn);
  float drawn = mix(parts.x, parts.y, turn);
  float layer = look.x;
  // A shadow is only seen on the cards above, so the foot of the box casts none.
  float tall = spread > 0.0 ? min(drawn, look.y * 2.0) : drawn;
  vec2 p = mix(box.xy - spread, box.xy + vec2(box.z, tall) + spread, corner);
  vec2 clip = p / size;
  gl_Position = vec4(clip.x * 2.0 - 1.0, 1.0 - clip.y * 2.0, 0.0, 1.0);
  if (spread > 0.0 && look.z < 0.0) gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
  spot = p - box.xy - box.zw * 0.5;
  at = vec3(spot / box.zw * mix(crops.xy, crops.zw, turn) + 0.5, layer);
  deep = look.z;
  // As glide.js has it.
  seen = look.w == 0.0 ? 1.0 : smoothstep(0.0, 1.0, (look.w < 0.0 ? 1.0 - turn : turn) * 1.3 - 0.3);
  extent = box.zw * 0.5;
  radius = look.y;
  colour = flat_;
}`, Q_ = `#version 300 es
precision mediump float;
precision mediump sampler2DArray;
uniform sampler2DArray sheet;
in vec3 at;
in highp vec2 spot;
flat in highp vec2 extent;
flat in float radius;
flat in vec3 colour;
flat in float deep;
flat in float seen;
uniform highp float spread;
uniform highp float px; // a CSS pixel
uniform highp float side; // of the pictures
uniform highp vec3 drops[2];
uniform vec3 shadow;
uniform vec4 rim;
uniform float shine;
uniform float dim;
out vec4 ink;
// The pictures have no smaller copies of themselves, so where one is drawn well under its own
// size a pixel is the mean of four looks at it. One look would leave gaps, and they shimmer
// as the picture shrinks.
vec3 picture() {
  highp vec2 across = dFdx(at.xy);
  highp vec2 down = dFdy(at.xy);
  highp float most = max(length(across), length(down)) * side;
  highp float reach = clamp(most - 1.0, 0.0, 1.0);
  if (reach == 0.0) return texture(sheet, at).rgb;
  highp vec2 a = (across * 0.375 + down * 0.125) * reach;
  highp vec2 b = (down * 0.375 - across * 0.125) * reach;
  return 0.25 * (texture(sheet, vec3(at.xy + a, at.z)).rgb + texture(sheet, vec3(at.xy - a, at.z)).rgb
    + texture(sheet, vec3(at.xy + b, at.z)).rgb + texture(sheet, vec3(at.xy - b, at.z)).rgb);
}
highp float outside(highp vec2 p) {
  highp vec2 q = abs(p) - extent + radius;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
}
void main() {
  highp float edge = outside(spot);
  if (spread > 0.0) {
    float clear = 1.0;
    for (int i = 0; i < 2; i++) {
      highp float far = outside(spot - vec2(0.0, drops[i].x * px)) / (drops[i].y * px);
      clear *= 1.0 - drops[i].z / (1.0 + exp(1.7 * far)); // near enough a blurred edge
    }
    float line = rim.a * clamp(0.5 - edge + px, 0.0, 1.0);
    ink = vec4(rim.rgb * line, line) + vec4(shadow, 1.0) * (1.0 - clear) * (1.0 - line);
    ink *= seen;
    return;
  }
  float cover = clamp(0.5 - edge, 0.0, 1.0);
  vec3 c = at.z < 0.0 ? colour : picture();
  if (deep >= 0.0) {
    c = mix(c, vec3(1.0), shine * clamp(0.5 + outside(spot - vec2(0.0, px)), 0.0, 1.0));
    c *= 1.0 - dim * deep;
  }
  ink = vec4(c * cover, cover) * seen;
}`;
function gi(n, t, a) {
  if (!n.w || !n.h || n.w <= 0 || n.h <= 0) return [1, 1];
  const r = n.w / n.h, s = t / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function $c(n, t, { x: a, y: r, w: s, h: o }) {
  return Wi(n, t, s, o).map(({ rest: l }) => {
    const i = -l.y - o * (1 - l.s) / 2;
    return {
      x: a + s * (1 - l.s) / 2,
      y: r - i,
      w: s * l.s,
      h: o * l.s,
      shown: i + 6
    };
  });
}
const mi = (n) => n > Rr * H_;
function $_(n, t, a, r, s) {
  const o = s ? a - t * (1 + Zc) : t * Zc;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function eb(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, Z_], [n.FRAGMENT_SHADER, Q_]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function tb(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? eb(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), v = [];
  let w = 0, k = !1, _ = !1;
  r.useProgram(o);
  const m = (Ie) => r.getUniformLocation(o, Ie), x = m("size"), S = m("from"), T = m("to"), R = m("turn"), C = m("spread"), A = m("side"), z = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, z);
  for (const Ie of Qc.keys())
    r.enableVertexAttribArray(Ie), r.vertexAttribDivisor(Ie, 1);
  r.enable(r.BLEND);
  const j = B_(r, l, (Ie) => {
    for (const Ze of Ie) ke.has(Ze) && (Z = !0);
    Z && t.arrived();
  }), I = [];
  let M = 0, D = !1, H = 0, G = 0;
  function B() {
    for (; !_ && !k && !D && M < Jc && M + I.length < Jc + W_; ) {
      const Ie = t.next(U_);
      if (!Ie.length) break;
      for (const Ze of Ie) d.add(Ze);
      ie(Ie);
    }
    _ || M || I.length || (p.size && !k && !G && H < K_ && (G = setTimeout(ae, Y_ * 2 ** Math.min(H++, 4))), t.idle());
  }
  function ae() {
    clearTimeout(G), G = 0, D = !1;
    for (const Ie of p) d.delete(Ie);
    p.clear(), B();
  }
  async function ie(Ie) {
    M++;
    try {
      const Ze = await fetch("/g?s=" + Ie.join("."));
      if (!Ze.ok) throw new Error(String(Ze.status));
      const pe = new Uint8Array(await Ze.arrayBuffer()), _e = Ie.filter((Re, qe) => pe[qe] === 1);
      _e.length && (I.push({ hashes: _e, data: pe.subarray(Ie.length) }), H = 0), Ie.forEach((Re, qe) => pe[qe] === 1 || p.add(Re));
    } catch {
      for (const Ze of Ie) p.add(Ze);
      D = !0;
    }
    M--, !_ && (I.length && de(), B());
  }
  const $ = [];
  let ee = 0;
  function de() {
    !ee && !_ && (ee = requestAnimationFrame(W));
  }
  function W() {
    if (ee = 0, _) return;
    for (; $.length && r.getSyncParameter($[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync($.shift());
    const Ie = performance.now() + 2;
    let Ze = !1;
    for (; I.length && !k && $.length < X_ && performance.now() < Ie; ) {
      const pe = I[0], _e = w % xs;
      if (_e === 0 && !Y()) break;
      const Re = Math.min(G_, pe.hashes.length, xs - _e);
      r.bindTexture(i, v[Math.floor(w / xs)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        _e,
        Rr,
        Rr,
        Re,
        l,
        pe.data.subarray(0, Re * Vc)
      );
      for (const qe of pe.hashes.splice(0, Re))
        u.set(qe, w++), he.has(qe) && (Z = !0);
      pe.data = pe.data.subarray(Re * Vc), pe.hashes.length || I.shift(), $.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Ze = !0;
    }
    k && (I.length = 0), Ze && t.arrived(), I.length && de(), B();
  }
  function Y() {
    if (v.length >= q_)
      return k = !0, !1;
    const Ie = r.createTexture();
    return r.bindTexture(i, Ie), r.texStorage3D(i, 1, l, Rr, Rr, xs), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ie), k = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), v.push(Ie), !0);
  }
  let te = 0, Q = 0, ye = 0, xe = 0, ue = !0;
  const he = /* @__PURE__ */ new Set(), ke = /* @__PURE__ */ new Set();
  let Ve = /* @__PURE__ */ new Set(), Z = !1, me = "";
  function ce() {
    const Ie = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ie === me && !ue) return !1;
    me = Ie;
    const { rim: Ze, ink: pe, drops: _e, shine: Re, dim: qe } = Ji[me];
    return r.uniform1f(m("px"), xe), r.uniform4fv(m("rim"), Ze), r.uniform3fv(m("shadow"), pe), r.uniform3fv(m("drops"), _e), r.uniform1f(m("shine"), Re), r.uniform1f(m("dim"), qe), !0;
  }
  function ge(Ie, Ze, pe) {
    Ze === Q && Ie === ye && pe === xe || (Q = Ze, ye = Ie, xe = pe, a.width = Math.round(Ie * pe), a.height = Math.round(Ze * pe), a.style.width = Ie + "px", a.style.height = Ze + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(x, a.width, a.height), ue = !0);
  }
  function Je({ rows: Ie, items: Ze, width: pe, look: _e, top: Re, upward: qe, vh: nt, whole: wt, between: Et }) {
    if (_ || pe <= 0) return;
    const le = window.devicePixelRatio || 1, ne = Math.min(nt * V_, Math.ceil(wt), Math.floor(c / le));
    if (a.hidden = ne <= 0, a.hidden) return;
    ge(pe, ne, le), ce() && (ue = !0);
    const Ae = $_(Re, nt, Q, wt, qe), De = Re - te < nt * (qe ? 2 : 0.25) && te > 0 || te + Q - Re - nt < nt * (qe ? 0.25 : 2) && te + Q < wt;
    if (!ue && (!De || Ae === te)) return;
    ue = !1, te = Ae, a.style.transform = "translateY(" + te + "px)";
    const it = [], bt = Et(te, te + Q);
    for (let Oe = bt ? bt[0] : 0; bt && Oe <= bt[1]; Oe++) {
      const { top: ct, height: vt } = Ie[Oe];
      for (const { index: kt, x: pt, w: J, dy: be } of wr(Ie[Oe], Ze, pe, _e)) {
        const Be = { x: pt, y: ct + be, w: J, h: vt - be };
        it.push({ index: kt, a: Be, b: Be, fade: 0 });
      }
    }
    const Fe = tt(it, Ze, _e, te, te);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, z), r.bufferData(r.ARRAY_BUFFER, Fe.data, r.STREAM_DRAW), He(Fe);
  }
  function tt(Ie, Ze, pe, _e, Re) {
    const qe = xe;
    he.clear(), ke.clear(), Ve = /* @__PURE__ */ new Set(), Z = !1;
    const nt = [[], []];
    let wt = 0;
    const Et = (De, it, bt, Fe, Oe, ct, vt) => {
      let kt = u.get(De.s);
      kt === void 0 && (he.add(De.s), kt = u.get(it.s), De = it);
      let pt = kt === void 0 ? null : v[Math.floor(kt / xs)], J = kt === void 0 ? -1 : kt % xs;
      const be = mi(Math.max(Fe.w, Fe.h, Oe.w, Oe.h) * qe);
      if (ct <= 0 && (be || kt === void 0)) {
        const Ce = j.find(De.s);
        Ce && ({ texture: pt, layer: J } = Ce), be && (Ce ? Ve : ke).add(De.s);
      }
      const [Be, et] = gi(De, Fe.w, Fe.h), [gt, mt] = Fe === Oe ? [Be, et] : gi(De, Oe.w, Oe.h), ut = nt[vt ? 0 : 1][Math.max(0, ct)] ??= /* @__PURE__ */ new Map();
      let At = ut.get(pt);
      At || ut.set(pt, At = []), At.push(
        Fe.x * qe,
        (Fe.y - _e) * qe,
        Fe.w * qe,
        Fe.h * qe,
        Oe.x * qe,
        (Oe.y - Re) * qe,
        Oe.w * qe,
        Oe.h * qe,
        Be,
        et,
        gt,
        mt,
        J,
        (ct < 0 ? 3 : 5) * qe,
        ct,
        vt,
        bt[0],
        bt[1],
        bt[2],
        Math.min(Fe.shown ?? Fe.h, Fe.h) * qe,
        Math.min(Oe.shown ?? Oe.h, Oe.h) * qe
      ), wt++;
    };
    for (const { index: De, a: it, b: bt, fade: Fe } of Ie) {
      const Oe = Ze[De], ct = u.has(Oe.s) ? [0, 0, 0] : t.colour(Oe);
      if (!ct) {
        he.add(Oe.s);
        continue;
      }
      const vt = lo(pe, Oe);
      if (Et(Oe, Oe, ct, it, bt, vt.length ? 0 : -1, Fe), !vt.length) continue;
      const kt = $c(pe, vt.length, it), pt = it === bt ? kt : $c(pe, vt.length, bt);
      vt.forEach((J, be) => Et(J, Oe, ct, kt[be], pt[be], be + 1, Fe));
    }
    for (const De of nt) De.reverse();
    const le = new Float32Array(wt * Fl);
    let ne = 0;
    for (const De of nt.flat())
      for (const it of De?.values() ?? [])
        le.set(it, ne), ne += it.length;
    const Ae = nt.map(
      (De) => De.filter(Boolean).map(
        (it) => [...it].map(([bt, Fe]) => ({ texture: bt, floats: Fe.length }))
      )
    );
    return { data: le, passes: Ae };
  }
  function He({ passes: Ie }) {
    let Ze = 0;
    for (const pe of Ie)
      for (const _e of pe) {
        pe.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(C, J_ * xe), Ne(Ze, _e.reduce((Re, { floats: qe }) => Re + qe, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(C, 0);
        for (const { texture: Re, floats: qe } of _e)
          r.bindTexture(i, Re), r.uniform1f(A, v.includes(Re) ? Rr : j.SIDE), Ne(Ze, qe), Ze += qe;
      }
  }
  function Ne(Ie, Ze) {
    let pe = Ie * 4;
    Qc.forEach((_e, Re) => {
      r.vertexAttribPointer(Re, _e, r.FLOAT, !1, Fl * 4, pe), pe += _e * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Ze / Fl);
  }
  const Qe = r.createBuffer();
  let Te = null;
  function Ke(Ie, Ze, pe, { width: _e, top: Re, vh: qe }) {
    if (_) return;
    const nt = window.devicePixelRatio || 1;
    a.hidden = !1, ge(_e, Math.max(Q, qe), nt), (Re < te || Re + qe > te + Q) && (te = Re < te ? Re : Re + qe - Q, a.style.transform = "translateY(" + te + "px)"), ce(), ue = !0, r.bindBuffer(r.ARRAY_BUFFER, Qe), (Te?.near !== Ie.near || Z) && (Te = { near: Ie.near, set: tt(Ie.near, Ie.items, Ie.look, ...Ie.down) }, r.bufferData(r.ARRAY_BUFFER, Te.set.data, r.STATIC_DRAW), j.pin(Ve)), r.uniform1f(S, (Ze[0] + Re - te) * nt), r.uniform1f(T, (Ze[1] + Re - te) * nt), r.uniform1f(R, pe), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((te + Q - Re - qe) * nt), a.width, Math.ceil(qe * nt) + 1), He(Te.set), r.disable(r.SCISSOR_TEST);
  }
  function lt() {
    Te = null, j.pin(/* @__PURE__ */ new Set()), r.uniform1f(S, 0), r.uniform1f(R, 0), ue = !0;
  }
  function _t() {
    _ = !0, clearTimeout(G), cancelAnimationFrame(ee), I.length = 0, u.clear(), j.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    _ || (_t(), t.lost());
  }), n.prepend(a), {
    paint: Je,
    glide: Ke,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: lt,
    /** Whether a photograph's picture is here to draw. */
    has: (Ie) => u.has(Ie),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: j.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ie) => Ve.has(Ie),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ie) => d.has(Ie),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      H = 0, D ? ae() : B();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      ue = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return Z && (ue = !0), Z;
    },
    destroy() {
      _t(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const Cn = 8, es = 18, Ar = 5, ol = 24, nb = 3, ab = 380, eu = 50, rb = 16, df = (n, t, a) => n + (t - n) * a;
function Bl(n, t, a, r, s = () => 0) {
  return Wi(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const c = df(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Cs = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, tu = /* @__PURE__ */ new Map();
function sb(n, t) {
  const a = `${n} ${t}`;
  let r = tu.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Ji[n];
  r = document.createElement("canvas"), r.width = Math.round((ol * 2 + 1) * t), r.height = Math.round((Cn * 2 + es + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (u) => {
    i.beginPath(), i.roundRect(Cn - u, Cn - u, ol * 2 + 1 - (Cn - u) * 2, 200, Ar + u);
  };
  c(0), i.fillStyle = Cs(o);
  for (const [u, d, p] of [l.slice(3), l.slice(0, 3)])
    p && (i.shadowColor = Cs(o, p), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Cs(s, s[3]), i.fill(), tu.set(a, r), r;
}
function ob({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
  let v = 0;
  function w(A) {
    A && u.add(A), v ||= requestAnimationFrame((z) => {
      v = 0;
      for (const M of d) M.draw(z);
      const j = performance.now() + nb, I = [...u].map((M) => ({ one: M, near: a(M.el) }));
      I.sort((M, D) => Number(D.near) - Number(M.near));
      for (const { one: M, near: D } of I) {
        if (!D && performance.now() > j) break;
        u.delete(M), M.draw(z);
      }
      (u.size || d.size) && w();
    });
  }
  function k(A, z) {
    s.set(A, z), s.size > r && s.delete(s.keys().next().value);
  }
  function _(A) {
    const z = o.get(A);
    o.delete(A);
    for (const j of z ?? []) j.came(A);
  }
  function m() {
    if (i || c || !t) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: A }) => {
      for (const [z, j] of A)
        j ? k(z, j) : o.has(z) && x(z), s.has(z) && _(z);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const A of [...o.keys()])
        x(A), s.has(A) && _(A);
    }, i;
  }
  function x(A) {
    if (l.has(A)) return;
    const z = new Image();
    if (z.fetchPriority = "low", z.src = n(A), z.complete && z.naturalWidth) {
      k(A, z);
      return;
    }
    l.set(A, z);
    const j = (I) => {
      l.get(A) === z && (l.delete(A), I && k(A, z), _(A));
    };
    z.decode().then(() => j(!0), () => j(!1));
  }
  function S(A) {
    const z = s.get(A);
    return z ? (s.delete(A), s.set(A, z), !0) : !1;
  }
  function T(A, z, j = null) {
    let I = A.filter((D) => !S(D));
    const M = I.length && j ? m() : null;
    M || I.forEach(x), I = I.filter((D) => !s.has(D));
    for (const D of I)
      o.has(D) || o.set(D, /* @__PURE__ */ new Set()), o.get(D).add(z);
    return M && M.postMessage({ need: I, list: j() }), I;
  }
  function R(A, z) {
    const j = o.get(A);
    j?.delete(z), !(!j || j.size) && (o.delete(A), l.get(A)?.removeAttribute("src"), l.delete(A));
  }
  function C() {
    const A = document.createElement("canvas");
    A.className = "deck", A.setAttribute("aria-hidden", "true"), A.hidden = !0;
    const z = A.getContext("2d", { willReadFrequently: !0 }), j = /* @__PURE__ */ new Set();
    let I = null, M = !1, D = 0, H = 0, G = [], B = [];
    const ae = { el: A, came: ie, draw: $ };
    function ie(W) {
      j.delete(W), j.size || w(ae);
    }
    function $(W, Y = !1) {
      if (!I) return;
      const { frames: te, w: Q, h: ye, look: xe, tint: ue } = I;
      let he = !1;
      B = te.map((Ne, Qe) => {
        const Te = Math.min(1, Math.max(0, (W - H - eu - (Qe + 1) * rb) / ab));
        return he ||= Te < 1 && G[Qe] !== D, df(G[Qe] ?? 0, D, 1 - (1 - Te) ** 3);
      }), he ? d.add(ae) : d.delete(ae);
      const ke = window.devicePixelRatio || 1, Ve = Bl(xe, te.length, Q, ye, () => 1), Z = Math.ceil(Cn - Ve[Ve.length - 1].y), me = Math.round((Q + Cn * 2) * ke), ce = Math.round((Z + es) * ke);
      (A.width !== me || A.height !== ce) && (A.width = me, A.height = ce, A.style.width = Q + Cn * 2 + "px", A.style.height = Z + es + "px", A.style.top = -Z + "px", A.style.left = -Cn + "px");
      const ge = document.documentElement.dataset.theme === "light" ? "light" : "dark", Je = M ? getComputedStyle(A).getPropertyValue("--accent") : "";
      z.setTransform(1, 0, 0, 1, 0, 0), z.clearRect(0, 0, me, ce), z.setTransform(ke, 0, 0, ke, Cn * ke, Z * ke);
      const tt = Bl(xe, te.length, Q, ye, (Ne) => B[Ne]);
      for (let Ne = tt.length - 1; Ne >= 0; Ne--)
        ee(tt[Ne], te[Ne], ue, Ne + 1, ge, ke, Je, Y);
      if (Y) return;
      const He = z.createLinearGradient(0, Ar - 1, 0, es);
      He.addColorStop(0, "rgb(0 0 0 / 0)"), He.addColorStop(1, "rgb(0 0 0 / 1)"), z.globalCompositeOperation = "destination-out", z.fillStyle = He, z.fillRect(-Cn, Ar - 1, Q + Cn * 2, es), z.globalCompositeOperation = "source-over";
    }
    function ee({ x: W, y: Y, w: te, h: Q }, ye, xe, ue, he, ke, Ve, Z) {
      const { shine: me, dim: ce, rim: ge } = Ji[he];
      if (Z) {
        const Ke = (lt, _t) => {
          z.beginPath(), z.roundRect(W - lt, Y - lt, te + lt * 2, es - Y + Ar * 2, Ar + lt), z.fillStyle = _t, z.fill();
        };
        Ke(1, Cs(ge, ge[3])), Ke(0, Cs(xe.map((lt) => lt * (1 - ce * ue))));
        return;
      }
      const Je = sb(he, ke), tt = Math.min(ol, te / 2 + Cn) * ke, He = Math.min(Q, es - Y), Ne = (Ke, lt, _t, Ie, Ze) => z.drawImage(Je, Ke, 0, lt, Ze * ke, _t, Y - Cn, Ie, Ze);
      Ne(0, tt, W - Cn, tt / ke, Cn + He), Ne(ol * ke, ke, W - Cn + tt / ke, te + Cn * 2 - tt * 2 / ke, Cn + 1), Ne(Je.width - tt, tt, W + te + Cn - tt / ke, tt / ke, Cn + He);
      const Qe = (Ke = 0) => z.roundRect(W, Y + Ke, te, He + Ar, [Ar, Ar, 0, 0]);
      z.save(), z.beginPath(), Qe(), z.fillStyle = Cs(xe), z.fill(), z.clip();
      const Te = s.get(ye.s);
      if (Te) {
        const [Ke, lt] = gi({ w: Te.width, h: Te.height }, te, Q), [_t, Ie] = [Te.width * Ke, Te.height * lt], [Ze, pe] = [(Te.width - _t) / 2, (Te.height - Ie) / 2];
        z.drawImage(Te, Ze, pe, _t, Ie * He / Q, W, Y, te, He);
      }
      z.globalAlpha = Ve ? 0.5 : ce * ue, z.fillStyle = Ve || "#000", z.fillRect(W, Y, te, He), me && (z.beginPath(), Qe(), Qe(1), z.globalAlpha = me, z.fillStyle = "#fff", z.fill("evenodd")), z.restore();
    }
    function de() {
      for (const W of j) R(W, ae);
      j.clear();
    }
    return {
      el: A,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(W, Y, te, Q, ye, xe = null) {
        de(), I = { frames: W, w: Y, h: te, look: Q, tint: ye ?? [0.12, 0.12, 0.14] }, A.hidden = !1, p.add(ae), [D, H, G] = [0, 0, W.map(() => 0)];
        for (const ue of T(W.map(({ s: he }) => he), ae, xe)) j.add(ue);
        $(performance.now(), j.size > 0);
      },
      /** The cover is another size. */
      resize(W, Y) {
        I && (Object.assign(I, { w: W, h: Y }), $(performance.now()));
      },
      hide() {
        I && (de(), I = null, M = !1, A.hidden = !0, p.delete(ae), u.delete(ae), d.delete(ae));
      },
      /** Pointed at, or not any more. */
      open(W) {
        !I || D === Number(W) || ([G, D, H] = [B, Number(W), performance.now()], W || (H -= eu), d.add(ae), w(ae));
      },
      /** Selected, or not any more. */
      wash(W) {
        M !== W && (M = W, I && w(ae));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!I) return /* @__PURE__ */ new Map();
        const W = Bl(I.look, I.frames.length, I.w, I.h, (Y) => B[Y]);
        return new Map(I.frames.map(({ id: Y }, te) => [Y, W[te]]));
      }
    };
  }
  return {
    create: C,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(A, z = !1) {
      if (!A.length && !i) return;
      const I = A.flatMap((M) => M.close ? M.list : []).slice(0, r / 2).reverse().filter((M) => !S(M)).reverse();
      m()?.postMessage({ lists: A.map(({ list: M }) => M), needs: I, waiting: [...o.keys()], first: z });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(A) {
      return new Promise((z) => {
        const j = /* @__PURE__ */ new Set(), I = {
          came(M) {
            j.delete(M), j.size || z();
          }
        };
        for (const M of T(A, I)) j.add(M);
        j.size || z();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const A of p) w(A);
    },
    destroy() {
      cancelAnimationFrame(v), i?.terminate(), s.clear();
    }
  };
}
const lb = 1.35, ib = 1.55, cb = 1.1, ub = 25, db = 15;
function fb({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? ub : db, l = r / 1e3, i = Math.log(n / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, p = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(p) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: p };
}
function nu(n, t, a = null) {
  const r = t > n, s = (i, c) => r ? i / c : c / i, o = Yi.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? ib : lb));
  return a ? l.find((i) => s(a(i), a(n)) >= cb) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const au = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function hb(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function vb({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function pb(n, t, a, r) {
  const s = (_, m) => {
    const x = _.rows[m];
    return wr(x, _.items, _.width, _.look).map(({ index: S, x: T, w: R, dy: C }) => ({
      index: S,
      x: T,
      y: x.top + C,
      w: R,
      h: x.height - C,
      top: x.top
    }));
  }, o = Vn(n.rows, ...a), l = Vn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = mb(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), p = [], v = ({ x: _, w: m }) => _ + m <= 0 || _ >= n.width, w = (_, [m, x]) => _.top + _.height >= m && _.top <= x;
  for (const [_, m] of u) {
    if (!w(n.rows[_], a) && !w(t.rows[m], r)) continue;
    const x = s(n, _), S = s(t, m), T = Math.max(x[0].index, S[0].index), R = Math.min(x[x.length - 1].index, S[S.length - 1].index), C = (A, z) => A[z - A[0].index];
    for (const A of x) {
      const { index: z } = A, j = z >= T && z <= R, I = z < T ? T : R, M = j ? C(S, z) : ru(A, C(x, I), C(S, I));
      p.push({ index: z, a: A, b: M, only: j ? 0 : -1, fade: j || v(M) ? 0 : -1 });
    }
    for (const A of S) {
      const { index: z } = A;
      if (z >= T && z <= R) continue;
      const j = z < T ? T : R, I = ru(A, C(S, j), C(x, j));
      p.push({ index: z, a: I, b: A, only: 1, fade: v(I) ? 0 : 1 });
    }
  }
  const k = (_, m, x, S, T) => {
    const [R, C] = ll(_.rows, i, c);
    for (let A = R; A <= C; A++) {
      if (S.has(A) || !w(_.rows[A], x)) continue;
      const z = wb(_, m, S, A);
      for (const j of s(_, A)) {
        const I = z(j);
        p.push({ index: j.index, a: T < 0 ? j : I, b: T < 0 ? I : j, only: T, fade: T });
      }
    }
  };
  return k(n, t, a, u, -1), k(t, n, r, d, 1), p;
}
function ll(n, t, a) {
  const r = (s) => {
    let o = 0, l = n.length - 1;
    for (; o < l; ) {
      const i = o + l >> 1;
      n[i].to <= s ? o = i + 1 : l = i;
    }
    return o;
  };
  return [r(t), r(a - 1)];
}
function gb(n, t, a) {
  let [r] = ll(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function mb(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = ll(n, a, r), [c, u] = ll(t, a, r), d = [];
  for (let w = l, k = c; w <= i && k <= u; ) {
    const _ = Math.min(n[w].to, t[k].to) - Math.max(n[w].from, t[k].from), m = Math.abs(n[w].top + n[w].height / 2 - s);
    _ > 0 && d.push({ i: w, j: k, worth: _ / (1 + 2 * m / o) }), n[w].to < t[k].to ? w++ : k++;
  }
  d.sort((w, k) => k.worth - w.worth);
  const p = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map();
  for (const { i: w, j: k } of d)
    p.has(w) || v.has(k) || (p.set(w, k), v.set(k, w));
  return { ofA: p, ofB: v };
}
function ru(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function wb(n, t, a, r) {
  const s = t.size / n.size, o = (v) => v.top + v.height / 2, l = (v) => {
    for (let w = r + v; n.rows[w] && Math.abs(w - r) < 12; w += v)
      if (a.has(w)) return { here: o(n.rows[w]), there: o(t.rows[a.get(w)]) };
    return null;
  }, i = o(n.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: n.middle, there: t.middle }, p = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (v) => ({ ...v, y: v.y + p - i, top: v.top + p - i });
}
const su = 2500, _b = 6e4, bb = 1500, ou = 2, yb = 200, lu = 0.5, xb = 2, kb = 2, Sb = 3e3, Mb = 4, iu = 1, Hl = 2, cu = 4, Eb = 3e7, Lo = 1.2, No = 110, Tb = 40, Ab = 2200, uu = 120, Rb = 450, Pb = 4, zb = 80, du = 150, Ob = 900, Cb = 4, Lb = 400, ks = 8, Nb = 12, Ib = 4, Db = 48, fu = 4, hu = 1, jb = 200, En = /* @__PURE__ */ new WeakMap();
function Fb(n) {
  return En.get(n).photo.getBoundingClientRect();
}
function Bb(n) {
  const { cards: t, photo: a, deck: r } = En.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function Hb(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const p = ob({
    address: vc,
    online: mn,
    seen: (y) => ut.has(Number(y.parentElement?.dataset.index)),
    most: mn ? 1200 : 400
  });
  let v = 0;
  const w = [];
  let k = 0, _ = null, m = a.look ?? "plain", x = m, S = a.order ?? null, T = a.beside ?? !1, R = a.tall ?? Ys, C = Os(R), A = 0, z = null, j = null, I = null, M = null, D = !1, H = !1, G = 0, B = 0, ae = 0, ie = a.onState || (() => {
  }), $ = !0, ee = 0, de = !1, W = !1, Y = null, te = !1;
  const Q = () => D || w.length > 0;
  function ye(y) {
    y.length && !r.length && (k = Math.max(k, Yn(y[0])));
    for (const P of y) (Yn(P) <= k ? r : w).push(P);
    a.folded?.(w.length ? Yn(w[0]) : null, _);
  }
  function xe(y) {
    if (G <= 0) return;
    const P = s.length, F = je ? je.began : C;
    if (v = Uo(s, r, v, G, y, m, S, T, F), s.length > P) {
      const U = s[s.length - 1];
      A = U.top + U.height + Ln;
      for (const oe of s.slice(P)) o.push(...zl(oe, r, G, m));
    }
    he();
  }
  function ue() {
    const y = _ ? _.reduce((oe, we) => oe + (we.t <= k ? we.tiles : 0), 0) : j;
    if (y === null || Q() || G <= 0 || v >= y) return 0;
    const P = s.length ? v / s.length : Math.max(1, G / C), F = s.length ? A / s.length : C + Ln, U = Math.round((y - v) / P * F);
    return Math.max(0, Math.min(U, Eb - A));
  }
  function he() {
    n.style.height = A + ue() + "px", t.style.top = Math.max(0, A - 1) + "px";
  }
  function ke() {
    return window.scrollY - n.offsetTop;
  }
  function Ve(y) {
    for (const oe of [c, i])
      for (let we = oe.length - 1; we >= 0; we--)
        if (oe[we].classList.contains("stacked") === y) return oe.splice(we, 1)[0];
    const P = document.createElement("div");
    P.className = y ? "tile stacked" : "tile", P.tabIndex = -1;
    const F = document.createElement("div");
    F.className = "tile-photo";
    const U = document.createElement("img");
    return U.decoding = "async", U.draggable = !1, U.addEventListener("load", () => {
      En.get(P).thumbed = !0, Ze(P);
    }), U.addEventListener("error", () => P.classList.add("missing")), F.appendChild(U), P.appendChild(F), En.set(P, { img: U, photo: F, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(P), P;
  }
  function Z(y, P, F = !1) {
    const U = En.get(P);
    for (const oe of [U.img, ...U.cards.map((we) => we.firstChild)])
      oe.complete || oe.removeAttribute("src");
    if (Ie(U), U.deck?.hide(), U.asked = U.thumbed = !1, P.classList.remove("loaded", "missing", "error", "found"), U.photo.style.backgroundImage = "", l.delete(y), mt.delete(y), U.kept = F && !P.contains(document.activeElement), U.kept) {
      c.push(P);
      return;
    }
    P.remove(), i.push(P);
  }
  function me(y) {
    const P = En.get(y);
    if (!P.asked) return;
    P.cards.slice(0, P.frames.length).every((U) => U.firstChild.complete) && y.classList.add("dealt");
  }
  function ce(y, P) {
    const F = En.get(y);
    for (!d && !F.deck && (F.deck = p.create(), y.insertBefore(F.deck.el, F.photo)); d && F.cards.length < P; ) {
      const U = document.createElement("div");
      U.className = "print", U.hidden = !0;
      const oe = document.createElement("img");
      oe.decoding = "async", oe.draggable = !1, oe.fetchPriority = "low", oe.addEventListener("load", () => {
        U.classList.add("in"), me(y);
      }), oe.addEventListener("error", () => me(y)), U.appendChild(oe), y.insertBefore(U, y.firstChild), U.style.setProperty("--deep", String(F.cards.length + 1)), F.cards.push(U);
    }
    F.tally || (F.tally = document.createElement("span"), F.tally.className = "tally-chip", F.tally.textContent = "0", F.photo.appendChild(F.tally));
  }
  function ge(y, P, F, U, oe, we) {
    const Me = En.get(y);
    F.length && ce(y, F.length), y.classList.remove("dealt"), Me.frames = d ? F : [], Me.w = U, Me.h = oe, !d && F.length && Me.deck.show(F, U, oe, m, Fe(P), we && !ne ? null : () => Ee(Number(y.dataset.index)));
    for (const We of Me.cards)
      We.hidden || (We.hidden = !0, We.className = "print");
    Me.tally && (Me.tally.firstChild.data = String(P.n));
  }
  function Je(y, P) {
    const F = Wi(m, y.frames.length, y.w, y.h);
    y.frames.forEach((U, oe) => {
      const we = y.cards[oe];
      we.dataset.id = String(U.id), we.className = P ? "print" : "print prompt", we.style.setProperty("--rest", qe(F[oe].rest)), we.style.setProperty("--open", qe(F[oe].open)), we.hidden = !1, we.firstChild.src = vc(U.s);
    });
  }
  const tt = /* @__PURE__ */ new Set(), He = /* @__PURE__ */ new Map();
  let Ne = 0;
  const Qe = (y, P) => a.sharp && !tt.has(y.s) && F1(y, P.w, P.h, devicePixelRatio);
  function Te(y = ke(), P = window.innerHeight) {
    if (!a.sharp || !$ || je || d && ne >= Lo) return;
    const F = d ? 0 : Math.min(P, ne * du) * (de ? -1 : 1), U = [];
    for (const [oe, we] of l) {
      const Me = En.get(we), We = r[oe];
      if (!Me.edge && !Qe(We, Me)) continue;
      const st = Me.y + Me.h / 2 - y - P / 2, at = Math.abs(st - F) - Me.h / 2, Lt = Math.max(Me.w, Me.h) * devicePixelRatio;
      Me.edge && at > P * 2 ? (Ie(Me), Ze(we)) : ns(Lt) > Me.edge && at < P && U.push({ el: we, item: We, away: at, long: Lt });
    }
    U.sort((oe, we) => oe.away - we.away);
    for (const { el: oe, item: we, long: Me } of U.slice(0, Pb - Ne)) Ke(oe, we.s, Me);
  }
  async function Ke(y, P, F) {
    const U = En.get(y), oe = new Image();
    _t(U), U.coming = oe;
    const we = new Promise((Me, We) => U.halt = We);
    U.edge = ns(F), oe.alt = "", oe.draggable = !1, oe.src = Qo(P, F), Ne++;
    try {
      const Me = oe.decode().catch((We) => {
        if (U.coming !== oe || mn || U.edge === ns(1 / 0)) throw We;
        return U.edge = ns(1 / 0), oe.src = Qo(P), oe.decode();
      });
      await Promise.race([Me, we]), U.coming === oe && lt(U, P, oe);
    } catch {
      U.coming === oe && (U.coming = null, U.sharp || (U.edge = 0, tt.add(P)));
    }
    Ze(y), Ne--, Te(Ae.top, Ae.vh);
  }
  function lt(y, P, F) {
    y.sharp?.remove(), y.sharp = F, y.coming = null, y.img.after(F), He.delete(P), He.set(P, { img: F, edge: y.edge }), He.size > zb && He.delete(He.keys().next().value);
  }
  function _t(y) {
    y.coming?.removeAttribute("src"), y.coming = null, y.halt?.();
  }
  function Ie(y) {
    y.sharp?.remove(), _t(y), y.sharp = null, y.edge = 0;
  }
  function Ze(y) {
    const P = En.get(y), F = r[Number(y.dataset.index)];
    if (!F || !P.thumbed) return;
    const U = !P.sharp && y.classList.contains("backed") && d?.clear(F.s) && Qe(F, P);
    y.classList.toggle("loaded", !U);
  }
  let pe = null, _e = 0;
  function Re(y, P) {
    if (!d) return;
    const F = ne === 0;
    if (clearTimeout(_e), F || (_e = setTimeout(() => {
      !$ || je || (ne = 0, Re(ke(), window.innerHeight));
    }, No)), pe && pe.tall === C && pe.still === F && pe.count === s.length && Math.abs(pe.top - y) < P / 4) return;
    pe = { top: y, tall: C, still: F, count: s.length };
    const oe = de ? -1 : 1, we = y + P / 2 + ne * du * oe, [Me, We] = de ? [fu, hu] : [hu, fu], st = Vn(s, we - P * (0.5 + Me), we + P * (0.5 + We));
    if (!st) return d.want([]);
    const at = [];
    for (let rn = st[0]; rn <= st[1]; rn++) {
      const _a = s[rn], ba = (_a.top + _a.height / 2 - we) * oe;
      at.push({ row: _a, away: ba < 0 ? -ba * 2 : ba });
    }
    at.sort((rn, _a) => rn.away - _a.away);
    const Lt = [];
    for (const { row: rn } of at)
      for (const { index: _a, w: ba } of wr(rn, r, G, m))
        (mi(Math.max(ba, rn.height) * devicePixelRatio) || F && Lt.length < jb) && Lt.push(r[_a].s);
    d.want(Lt);
  }
  const qe = ({ y, s: P }) => `translateY(${y.toFixed(2)}px) scale(${P.toFixed(4)})`;
  let nt = 0;
  function wt(y = ke()) {
    if (clearTimeout(nt), nt = 0, m === "plain" || !$ || !d) return;
    const P = window.innerHeight, F = y - P / 2, U = Vn(s, F, F + P * 2);
    if (U)
      for (let oe = s[U[0]].from; oe < s[U[1]].to; oe++) {
        const we = En.get(l.get(oe));
        if (!we || we.asked || (we.asked = !0, !we.frames.length)) continue;
        const Me = l.get(oe).classList.contains("backed");
        Je(we, ne === 0 && !we.kept && !Me && ut.has(oe));
      }
  }
  let Et = 0, le = 0, ne = 0, Ae = { top: 0, vh: window.innerHeight };
  function De({ top: y, vh: P }) {
    ne < Lo ? (wt(y), Te(y, P)) : (d || Te(y, P), clearTimeout(nt), nt = setTimeout(() => {
      ne = 0, wt(), Te();
    }, No));
  }
  function it(y, P, F, U, oe, we) {
    let Me = l.get(y);
    const We = r[y];
    if (mt.delete(y)) {
      const st = En.get(Me);
      st.w = U, st.h = oe, st.deck?.resize(U, oe), Me.classList.contains("loaded") || u.push(y);
    }
    if (!Me) {
      const st = lo(m, We);
      Me = Ve(st.length > 0), Me.dataset.index = String(y);
      const at = En.get(Me).img;
      ge(Me, We, st, U, oe, we), at.fetchPriority = we ? "high" : "low", Me.classList.remove("loaded", "missing"), at.src = Es(We.s), at.complete && at.naturalWidth && (En.get(Me).thumbed = !0, Me.classList.add("loaded"));
      const Lt = d?.has(We.s) ?? !1;
      Me.classList.toggle("backed", Lt);
      const rn = Qe(We, En.get(Me)) ? He.get(We.s) : null;
      rn && !rn.img.isConnected && rn.edge >= ns(Math.max(U, oe) * devicePixelRatio) && (En.get(Me).edge = rn.edge, lt(En.get(Me), We.s, rn.img)), Lt || u.push(y), a.fill && a.fill(Me, We), bt(Me), Me.isConnected || n.appendChild(Me), l.set(y, Me);
    }
    En.get(Me).y = F, Me.style.width = U + "px", Me.style.height = oe + "px", Me.style.transform = "translate(" + P + "px," + F + "px)";
  }
  function bt(y) {
    En.get(y).deck?.wash(y.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function Fe(y) {
    return y.tint === void 0 && (y.tint = y.th ? a.average(y.th) : null), y.tint;
  }
  function Oe(y, P) {
    P.th && (P.url === void 0 && (P.url = a.thumbHash(P.th)), P.url && (En.get(y).photo.style.backgroundImage = "url(" + P.url + ")"));
  }
  function ct() {
    ae = 0;
    const y = performance.now() + Mb, P = [];
    for (const U of u) {
      const oe = l.get(U);
      oe && !oe.classList.contains("loaded") && P.push(U);
    }
    P.sort((U, oe) => Number(ut.has(oe)) - Number(ut.has(U)));
    let F = 0;
    for (; F < P.length && performance.now() < y; ) {
      const U = P[F++];
      Oe(l.get(U), r[U]);
    }
    u.length = 0;
    for (const U of P.slice(F)) u.push(U);
    u.length && (ae = requestAnimationFrame(ct));
  }
  const vt = /* @__PURE__ */ new Map(), kt = [];
  let pt = "";
  function J(y, P) {
    const F = o.length ? Vn(o, y - P, y + P * 2) : null, U = F ? F.join() : "";
    if (U !== pt) {
      pt = U;
      for (const [oe, we] of vt)
        F && oe >= F[0] && oe <= F[1] || (vt.delete(oe), we.remove(), kt.push(we));
      for (let oe = F?.[0] ?? 0; F && oe <= F[1]; oe++) {
        if (vt.has(oe)) continue;
        const we = o[oe], Me = kt.pop() ?? a.makeHead();
        Me.dataset.head = String(oe), be(Me, we), n.appendChild(Me), vt.set(oe, Me);
      }
    }
  }
  function be(y, P) {
    y.style.width = P.w + "px", y.style.height = P.height + "px", y.style.transform = "translate(" + P.x + "px," + P.top + "px)", a.fillHead(y, P, P.part ? [] : et(P.at));
  }
  function Be() {
    for (const y of vt.values())
      y.remove(), kt.push(y);
    vt.clear(), o.length = 0, pt = "";
  }
  function et(y) {
    let P = y + 1;
    for (; P < r.length && !fi(r, P, S); ) P++;
    return r.slice(y, P);
  }
  let gt = 0;
  const mt = /* @__PURE__ */ new Set(), ut = /* @__PURE__ */ new Set();
  let At = 0, Ce = 0;
  function ht(y, P, F) {
    cancelAnimationFrame(At), At = 0;
    const U = F ? 1 / 0 : performance.now() + kb, oe = s[y[0]].from, we = s[y[1]].to, Me = [];
    for (const sn of l.keys()) (sn < oe || sn >= we) && Me.push(sn);
    const We = [];
    for (let sn = y[0]; sn <= y[1]; sn++) We.push(sn);
    const st = window.innerHeight, at = (sn) => sn.top < P + st && sn.top + sn.height > P, Lt = (sn) => at(sn) ? 0 : sn.top < P === de ? 1 : 2;
    We.sort((sn, Hn) => Lt(s[sn]) - Lt(s[Hn]) || (de ? Hn - sn : sn - Hn)), ut.clear();
    for (const sn of We) {
      if (!at(s[sn])) break;
      for (let Hn = s[sn].from; Hn < s[sn].to; Hn++) ut.add(Hn);
    }
    let rn = !1, _a = 0;
    const ba = !Ge(P, st);
    for (const sn of We) {
      const Hn = s[sn];
      if (!(!mt.size && l.has(Hn.from) && l.has(Hn.to - 1))) {
        if (!(ba && at(Hn)) && U < 1 / 0 && (rn = _a++ >= xb || performance.now() > U))
          break;
        for (let Xs = Hn.from; Xs < Hn.to && Me.length; Xs++) {
          const Vs = Me.pop();
          Z(Vs, l.get(Vs), !0);
        }
        It(Hn, at(Hn));
      }
    }
    for (const sn of c) sn.remove();
    for (i.push(...c.splice(0)); Me.length && !(rn ||= performance.now() > U); ) {
      const sn = Me.pop();
      Z(sn, l.get(sn));
    }
    rn && (At = requestAnimationFrame(() => Pt())), u.length && !ae && (ae = requestAnimationFrame(ct));
  }
  function It(y, P) {
    for (const F of wr(y, r, G, m))
      it(F.index, F.x, y.top + F.dy, F.w, y.height - F.dy, P);
  }
  function Pt(y = !1) {
    if (!$ || je) return;
    const P = window.innerHeight, F = window.scrollY, U = F - n.offsetTop, oe = performance.now();
    if (Ae = { top: U, vh: P }, F !== Et) {
      de = F > 0 && F < Et;
      const at = Math.max(1, oe - le);
      ne += (Math.abs(F - Et) / at - ne) * (1 - Math.exp(-at / Tb)), Et = ee = F, le = oe;
    } else oe - le >= No && (ne = 0);
    d?.paint({
      rows: s,
      items: r,
      width: G,
      look: m,
      top: U,
      upward: de,
      vh: P,
      whole: A,
      between: (at, Lt) => Vn(s, at, Lt)
    }), Re(U, P), J(U, P);
    const we = Ge(U, P), Me = we ? lu : de ? Hl : iu, We = we ? lu : de ? iu : Hl, st = Vn(s, U - P * Me, U + P * (1 + We));
    if (st) {
      if (F !== gt && (gt = F, cn = de ? Math.max(0, s[st[0]].from - yb) : s[st[0]].from), clearTimeout(Ce), !y && ne >= Lo && we) {
        clearTimeout(nt), Ce = setTimeout(Pt, No);
        return;
      }
      ne && Le(st, P), ht(st, U, y), Xt(st, P), ne || Le(st, P), De(Ae);
    }
  }
  const yt = /* @__PURE__ */ new Map();
  function Xt(y, P) {
    if (d || !a.readAhead || ne < Lo) return;
    const F = de ? -1 : 1, U = Math.min(ne * Ob, P * Cb), oe = s[de ? y[0] : y[1]];
    for (let we = (de ? y[0] : y[1]) + F; s[we] && !(Math.abs(s[we].top - oe.top) > U); we += F)
      for (let Me = s[we].from; Me < s[we].to; Me++) {
        const { s: We } = r[Me];
        if (yt.has(We)) continue;
        const st = new Image();
        st.fetchPriority = "low", st.src = Es(We), yt.set(We, st);
      }
    for (const [we, Me] of yt) {
      if (yt.size <= Lb) break;
      Me.complete || Me.removeAttribute("src"), yt.delete(we);
    }
  }
  let Se = -1;
  function Ee(y) {
    const P = y - y % ks;
    return r.slice(P, P + ks).flatMap((F) => lo(m, F).map(({ s: U }) => U));
  }
  function Le(y, P) {
    if (d || !a.readAhead || m === "plain") return;
    const F = de ? y[0] : y[1];
    if (F === Se) return;
    Se = F;
    const U = (at) => {
      const [Lt, rn] = Vn(s, Ae.top - P * at, Ae.top + P * (1 + at)) ?? y;
      return [Math.floor(s[Lt].from / ks), Math.ceil(s[rn].to / ks)];
    }, [oe, we] = U(Nb), Me = U(Ib), We = Math.floor(s[F].from / ks), st = [];
    for (let at = oe; at < we; at++) {
      const Lt = (at - We) * (de ? -1 : 1);
      st.push({ k: at, away: Lt < 0 ? -Lt * 2 : Lt, close: at >= Me[0] && at < Me[1] });
    }
    st.sort((at, Lt) => at.away - Lt.away), st.length = Math.min(st.length, Db), p.ahead(st.map(({ k: at, close: Lt }) => ({ list: Ee(at * ks), close: Lt })), ne > 0);
  }
  function Ge(y, P) {
    const F = d && Vn(s, y, y + P);
    if (!F) return !1;
    const U = s[F[0]].from, oe = s[F[1]].to;
    let we = 0;
    for (let Me = U; Me < oe; Me++) d.has(r[Me].s) || we++;
    return we <= (oe - U) * 0.1;
  }
  function $e(y = ke()) {
    return G <= 0 || !$ ? !1 : A - (y + window.innerHeight) < su;
  }
  function rt() {
    return a.readAhead && $ && G > 0 && !Q() && r.length < _b;
  }
  function ot() {
    rt() ? Tt(!0) : d ? d.load() : Ht();
  }
  function Ht() {
    for (let y = 0; y < ou; y++) en();
  }
  let Ut = Promise.resolve();
  function Tt(y = !1) {
    return H || Q() || te || (H = !0, Ut = kn(y)), Ut;
  }
  function Ot(y) {
    typeof y.stacks == "number" ? (j = y.stacks, I = typeof y.total == "number" ? y.total : null, M = y.stacked ?? null) : typeof y.total == "number" && (j = y.total);
  }
  function Mt(y, P) {
    z === null && (_ = y.parts ?? null), ye(y.photos), z = y.next, D = z === null, Ot(y), xe(Q()), d?.spoil(), Pt(), d?.load(), ie({ loading: !P, count: r.length, exhausted: Q(), total: j, tiles: I, stacked: M });
  }
  async function Rt() {
    const y = B, P = Y;
    let F = !1;
    ie({ loading: !0, exhausted: !1 });
    try {
      const U = await a.fetchPage(null);
      if (y !== B) return;
      const oe = [];
      Uo(oe, U.photos, 0, G, U.next === null, m, P.order, P.beside, C);
      const we = oe.findIndex((We) => We.top > window.innerHeight - n.offsetTop), Me = U.photos.slice(0, oe[we < 0 ? oe.length - 1 : we]?.to ?? 0);
      if (await vn(Me, P.pictures), y !== B) return;
      zn(P.order, P.beside), Mt(U, !1);
    } catch (U) {
      if (F = !0, y !== B) return;
      zn(P.order, P.beside), ie({ error: String(U) });
    } finally {
      y === B && (H = !1, ie({ loading: !1, count: r.length, exhausted: Q(), total: j, tiles: I, stacked: M }), !F && !Q() && $e() ? Tt() : F || ot());
    }
  }
  function vn(y, P) {
    const F = y.filter(({ s: U }) => !d?.has(U)).map(({ s: U }) => {
      const oe = new Image();
      return P.push(oe), oe.fetchPriority = "high", oe.src = Es(U), oe.decode().catch(() => {
      });
    });
    return d || F.push(p.ready(y.flatMap((U) => lo(m, U).map(({ s: oe }) => oe)))), Promise.race([Promise.all(F), new Promise((U) => setTimeout(U, bb))]);
  }
  function zn(y, P) {
    Y = null, Ma(), S = y, T = P;
    for (const [F, U] of Array.from(l)) Z(F, U);
    p.ahead([]), Se = -1, r.length = 0, w.length = 0, k = 0, _ = null, a.folded?.(null, null), s.length = 0, Be(), u.length = 0, v = 0, A = 0, yn = wa = null, z = null, j = null, I = null, M = null, D = !1, n.style.height = "0px", d?.spoil(), ee = 0, $ && window.scrollTo(0, 0);
  }
  async function kn(y) {
    const P = B;
    let F = !1;
    ie({ loading: !y, count: r.length, exhausted: Q(), total: j, tiles: I, stacked: M });
    try {
      do {
        const U = await a.fetchPage(z);
        if (P !== B) return;
        Mt(U, y);
      } while (!Q() && $e());
    } catch (U) {
      F = !0, P === B && ie({ error: String(U) });
    } finally {
      P === B && (H = !1, ie({ loading: !1, count: r.length, exhausted: Q(), total: j, tiles: I, stacked: M }), F || ot());
    }
  }
  function Nn() {
    w.length && (fa(), k = Yn(w[0]), ye(w.splice(0)), xe(Q()), d?.spoil(), Pt(), ie({ count: r.length, exhausted: Q() }), $e() ? Tt() : ot());
  }
  const hn = /* @__PURE__ */ new Set();
  let Wt = 0, cn = 0;
  function Sa(y) {
    for (let P = 0; P < r.length; P++) {
      cn >= r.length && (cn = 0);
      const F = y(r[cn]);
      if (F) return F;
      cn++;
    }
    return null;
  }
  const un = () => Sa(({ s: y }) => hn.has(y) || d?.has(y) ? null : y);
  function $t(y) {
    const P = /* @__PURE__ */ new Set(), F = ({ s: we }) => !P.has(we) && !d.asked(we), U = (we) => F(we) ? we.s : null, oe = (we) => lo(m, we).find(F)?.s;
    for (const we of [U, oe])
      for (let Me; P.size < y && (Me = Sa(we)); ) P.add(Me);
    return [...P];
  }
  async function en() {
    if (!a.readAhead || a.sparing || Wt >= ou) return;
    Wt++;
    let y = 0;
    for (let P; $ && !H && y < 3 && (P = un()) !== null; ) {
      hn.add(P);
      try {
        await (await fetch(Es(P), { priority: "low" })).arrayBuffer(), y = 0;
      } catch {
        y++, hn.delete(P), await new Promise((F) => setTimeout(F, 1e3));
      }
    }
    Wt--;
  }
  let aa = 0;
  function ra() {
    $ && (ee = window.scrollY, !aa && (aa = requestAnimationFrame(() => {
      aa = 0;
      const y = ke();
      Pt(), tn && Ue(), $e(y) && Tt();
    })));
  }
  let yn = null;
  function ua() {
    const y = Vn(s, ke(), ke() + window.innerHeight), P = [];
    if (y)
      for (const F of s.slice(y[0], y[1] + 1))
        for (let U = F.from; U < F.to; U++)
          P.push({ id: r[U].id, at: U, offset: F.top - ke() });
    return P;
  }
  function ar() {
    if (yn?.y === window.scrollY) return [yn.anchor];
    const y = ua(), P = y.filter((F) => F.offset >= n.offsetTop);
    return P.length ? P : y;
  }
  function Xn(y, P = null) {
    Ma(), wa = pe = null;
    const F = P ?? ua(), U = !d && !y && m === x;
    x = m;
    for (const [We, st] of Array.from(l))
      U && !st.classList.contains("backed") ? mt.add(We) : Z(We, st);
    s.length = 0, Be(), u.length = 0, v = 0, A = 0, d?.spoil();
    const oe = F.find((We) => We.offset >= n.offsetTop) ?? F[0];
    let we = yn && yn.y === window.scrollY ? yn.anchor : oe;
    if (y) {
      y();
      const We = new Map(r.flatMap((at, Lt) => (at.m ?? [at]).map((rn) => [rn.id, Lt]))), st = F.filter((at) => We.has(at.id)).map((at) => ({ ...at, at: We.get(at.id), by: Math.abs(We.get(at.id) - at.at) }));
      we = st.reduce((at, Lt) => Lt.by < at.by ? Lt : at, st[0]);
    }
    xe(Q());
    const Me = we && s.find((We) => We.to > we.at);
    Me && window.scrollY > 0 ? (window.scrollTo(0, Me.top + n.offsetTop - we.offset), yn = { anchor: we, y: window.scrollY }) : yn = null, Pt(!0);
    for (const We of mt) Z(We, l.get(We));
    a.laid?.(), $e() && Tt();
  }
  let je = null, wa = null;
  const jr = () => $ && d !== null && Ge(ke(), window.innerHeight);
  function Fr(y, P) {
    const F = y.rows.find((U) => U.to > P.at) ?? y.rows[y.rows.length - 1];
    return y.middle = P.at < 0 ? 0 : F.top + F.height / 2, y;
  }
  function kr(y) {
    const P = -rr(y), F = Vn(y.rows, P, P + window.innerHeight) ?? [0, 0], { from: U } = y.rows[F[0]], { to: oe } = y.rows[F[1]];
    return (we) => gb(da(we).rows, U, oe);
  }
  function da(y) {
    let P = je.views.get(y);
    if (P) return P;
    P = y === je.began ? { rows: s, packed: v } : { rows: [] }, P.packed ??= Uo(P.rows, r, 0, G, Q(), m, S, T, y);
    const F = P.rows[P.rows.length - 1];
    return Object.assign(P, { size: y, items: r, width: G, look: m, whole: F.top + F.height + Ln }), je.views.set(y, Fr(P, je.anchor)), P;
  }
  function Br() {
    const y = window.scrollY;
    if (!je && wa?.y === y) return wa.anchor;
    if (y <= 0) return { at: -1, y: n.offsetTop };
    const P = (n.offsetTop + window.innerHeight) / 2, [F] = Vn(s, ke() + P, ke() + P), U = (we) => Math.abs(we.x + we.w / 2 - G / 2), { index: oe } = wr(s[F], r, G, m).reduce((we, Me) => U(Me) < U(we) ? Me : we);
    return { at: oe, y: s[F].top + s[F].height / 2 - ke() };
  }
  function Sr(y) {
    const P = performance.now();
    if (!je) {
      const F = Br(), U = n.offsetTop;
      je = {
        began: C,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: F,
        size: C,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: P,
        head: U,
        foot: document.documentElement.scrollHeight - U - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Hr)
      }, je.a = da(C), clearTimeout(Ce), clearTimeout(nt), cancelAnimationFrame(At);
    }
    je.dragged = P - je.since < uu, je.since = P, R = y, C = Os(y);
  }
  const rr = (y) => vb({
    middle: y.middle,
    y: je.anchor.y,
    whole: y.whole,
    head: je.head,
    foot: Q() ? je.foot : 1 / 0,
    vh: window.innerHeight
  });
  function ms(y) {
    const P = je.dragged && y - je.since < uu;
    let F = P ? R : C;
    if (je.b && !P) {
      const { a: { size: U }, b: { size: oe } } = je;
      if (F > Math.min(U, oe) && F < Math.max(U, oe)) {
        const we = kr(je.a);
        F = au(we(C), we(U), we(oe)) < 0.5 ? U : oe;
      }
    }
    for (Object.assign(je, fb(je, F, Math.min(40, y - je.then), P), { then: y }); ; ) {
      if (!je.b) {
        const { size: oe, a: we } = je;
        if (oe === we.size) return 0;
        const Me = oe > we.size ? Math.max(oe, F) : Math.min(oe, F), We = nu(we.size, Me, P ? kr(we) : null);
        if (We === null) return 0;
        je.b = da(We);
      }
      const U = au(je.size, je.a.size, je.b.size);
      if (U > 0 && U < 1) return U;
      U >= 1 && (je.a = je.b), je.b = null;
    }
  }
  function Hr() {
    const y = performance.now(), P = window.innerHeight, F = window.scrollY;
    if (Math.abs(F - je.y) > P) {
      je.anchor = Br();
      for (const Lt of je.views.values()) Fr(Lt, je.anchor);
      je.near = je.ahead = null;
    } else F !== je.y && (je.anchor = { ...je.anchor, y: je.anchor.y - (F - je.y) });
    je.y = F;
    const U = ms(y), { a: oe } = je, we = je.b ?? oe, Me = [oe, we].map(rr), We = (Lt) => Lt?.a === oe && Lt.b === we && Lt.spans.every(([rn, _a], ba) => -Me[ba] >= rn && P - Me[ba] <= _a);
    We(je.near) ? je.b && Ur(P) : (je.near = We(je.ahead) ? je.ahead : qr(oe, we, P), je.ahead = null, sr(je.near, P), Ks());
    const { near: st } = je, at = F - je.head;
    n.classList.add("zooming"), d.glide(st, Me.map((Lt, rn) => Lt + st.down[rn]), U, { width: G, top: at, vh: P }), Wa(Me, U, at), !je.b && je.size === C && y - je.since > Rb ? Yr() : je.frame = requestAnimationFrame(Hr);
  }
  function qr(y, P, F) {
    const U = F * 0.4, oe = [y, P].map(rr).map((We) => [-We - U, F - We + U]), we = pb(y, P, oe[0], oe[1]), Me = Wr(P, 1, we);
    return y !== P && Me.push(...Wr(y, 0, we)), { a: y, b: P, near: we, items: r, look: m, down: oe.map(([We]) => We), spans: oe, signs: Me };
  }
  function sr(y, P) {
    const [{ down: F }, U] = [y, P / 2 + P * 0.4], oe = [];
    for (const { index: we, a: Me, b: We } of y.near)
      mi(Math.max(Me.w, Me.h, We.w, We.h) * devicePixelRatio) && oe.push({ s: r[we].s, away: Math.abs(We.y + We.h / 2 - F[1] - U) });
    pe = null, d.want(oe.sort((we, Me) => we.away - Me.away).map(({ s: we }) => we));
  }
  function Ur(y) {
    if (je.ahead) return;
    const { a: P, b: F } = je, U = F.size > P.size ? 1 / 0 : 0;
    let oe = !1;
    const we = kr(F), Me = nu(F.size, U, (We) => je.views.has(We) ? we(We) : oe ? U : (oe = !0, we(We)));
    Me !== null && !oe && (je.ahead = qr(F, da(Me), y));
  }
  function Ks() {
    for (const { el: y } of je.signs) y.remove();
    je.signs = je.near.signs, n.append(...je.signs.map(({ el: y }) => y));
  }
  function Wr(y, P, F) {
    const U = /* @__PURE__ */ new Map();
    for (const st of F)
      (P ? st.only >= 0 : st.only < 0) && U.set(st.index, st);
    const oe = [];
    if (!U.size) return oe;
    const we = Math.max(...U.keys()), Me = Math.min(...U.keys()), We = y.rows.filter((st) => st.to > Me && st.from <= we);
    for (const st of We.flatMap((at) => zl(at, r, G, m))) {
      const at = U.get(st.at);
      if (!at) continue;
      const Lt = a.makeHead();
      Lt.classList.add("adrift"), be(Lt, st);
      const rn = P ? at.b : at.a;
      st.part && (Lt.style.width = st.w + "px"), oe.push({ el: Lt, box: at, right: st.x - rn.x, down: st.top - rn.top });
    }
    return oe;
  }
  function Wa(y, P, F) {
    for (const { el: U, box: oe, right: we, down: Me } of je.signs) {
      const We = oe.a.top + y[0], st = oe.a.x + (oe.b.x - oe.a.x) * P + we, at = We + (oe.b.top + y[1] - We) * P + Me + F;
      U.style.transform = "translate(" + st.toFixed(2) + "px," + at.toFixed(2) + "px)", oe.only && (U.style.opacity = hb(oe.only, P).toFixed(3));
    }
  }
  function Ma() {
    if (je) {
      cancelAnimationFrame(je.frame);
      for (const { el: y } of je.signs) y.remove();
      je = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function Yr() {
    const { a: y, anchor: P } = je, F = Math.round(je.head - rr(y));
    if (Ma(), y.rows !== s) {
      for (const [U, oe] of Array.from(l)) Z(U, oe);
      Be(), u.length = 0, s.length = 0;
      for (const U of y.rows) {
        s.push(U);
        for (const oe of zl(U, r, G, m)) o.push(oe);
      }
      v = y.packed, A = y.whole, xe(Q());
    }
    if (yn = null, !$) {
      ee = F;
      return;
    }
    window.scrollY !== F && window.scrollTo(0, F), Et = ee = window.scrollY, le = performance.now(), ne = 0, wa = { anchor: P, y: window.scrollY }, Pt(), a.laid?.(), $e() && Tt();
  }
  function fa() {
    je && (je.a = da(C), Yr());
  }
  async function Mr() {
    const y = ++B;
    H = !0, ie({ loading: !0 });
    const P = () => {
      if (!a.readAhead) return r.length;
      const We = Vn(s, ke(), ke() + window.innerHeight * (1 + Hl));
      return We ? s[We[1]].to : 0;
    }, F = [], U = /* @__PURE__ */ new Map(), oe = () => {
      if (!te || window.scrollY <= 0) return F.length >= P();
      const We = ar(), st = We.filter((at) => U.has(at.id)).map((at) => U.get(at.id));
      return st.length * 2 > We.length && F.length >= Math.max(...st) + 2 * ua().length;
    };
    let we = null, Me = !1;
    try {
      do {
        const st = await a.fetchPage(we);
        if (y !== B) return;
        we === null && (_ = st.parts ?? null);
        for (const at of st.photos) {
          if (te) for (const Lt of at.m ?? [at]) U.set(Lt.id, F.length);
          F.push(at);
        }
        we = st.next, Ot(st);
      } while (we !== null && !oe());
      const We = te ? ar() : null;
      te = !1, H = !1, z = we, D = we === null, Xn(() => {
        r.length = 0, w.length = 0, ye(F);
      }, We);
    } catch (We) {
      Me = !0, y === B && ie({ error: String(We) });
    } finally {
      y === B && (Me && (H = !1), ie({ loading: !1, count: r.length, exhausted: Q(), total: j, tiles: I, stacked: M }), Me || ot());
    }
  }
  function Kr() {
    if (!$) return;
    const y = n.clientWidth;
    y === G || y <= 0 || (G = y, Xn());
  }
  let Gr = !1, tn = null, Ia = 0, Qn = null, Ya = !1;
  function re(y, P) {
    const F = n.getBoundingClientRect();
    return { x: y - F.left, y: P - F.top };
  }
  function ze(y) {
    Qn || (Qn = document.createElement("div"), Qn.className = "marquee", n.appendChild(Qn)), Qn.hidden = !1, Qn.style.width = y.right - y.left + "px", Qn.style.height = y.bottom - y.top + "px", Qn.style.transform = "translate(" + y.left + "px," + y.top + "px)";
  }
  function Ue() {
    if (!tn) return;
    const { x: y, y: P } = re(tn.cx, tn.cy);
    if (!tn.live) {
      if (Math.abs(y - tn.ax) < cu && Math.abs(P - tn.ay) < cu) return;
      tn.live = !0, a.sweepStart(tn.index === null ? null : r[tn.index], tn.index);
    }
    const F = {
      left: Math.min(tn.ax, y),
      right: Math.max(tn.ax, y),
      top: Math.min(tn.ay, P),
      bottom: Math.max(tn.ay, P)
    };
    ze(F), a.sweepMove(Ol(s, r, G, F, m).map((U) => r[U]));
  }
  function St(y) {
    if (fa(), Ya = !1, !Gr || y.button !== 0 || y.shiftKey) return;
    const { x: P, y: F } = re(y.clientX, y.clientY), oe = Ol(s, r, G, { left: P, top: F, right: P, bottom: F }, m);
    tn = {
      ax: P,
      ay: F,
      cx: y.clientX,
      cy: y.clientY,
      index: oe.length ? oe[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Dt), window.addEventListener("pointerup", Vt), window.addEventListener("pointercancel", Vt);
  }
  function Dt(y) {
    tn && (tn.cx = y.clientX, tn.cy = y.clientY, !Ia && (Ia = requestAnimationFrame(() => {
      Ia = 0, Ue();
    })));
  }
  function Vt(y) {
    if (!tn) return;
    window.removeEventListener("pointermove", Dt), window.removeEventListener("pointerup", Vt), window.removeEventListener("pointercancel", Vt), cancelAnimationFrame(Ia), Ia = 0, tn.cx = y.clientX, tn.cy = y.clientY, Ue();
    const P = tn.live;
    tn = null, Qn && (Qn.hidden = !0), P && (Ya = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", St);
  function dn(y) {
    const P = y.target.closest(".tile");
    if (P || !d) return P;
    const { x: F, y: U } = re(y.clientX, y.clientY), [oe] = Ol(s, r, G, { left: F, top: U, right: F, bottom: U }, m);
    return oe === void 0 ? null : (Pt(!0), l.get(oe) ?? null);
  }
  function Fn(y) {
    if (Ya) {
      Ya = !1;
      return;
    }
    const P = y.target.closest(".day");
    if (P) {
      a.head(o[Number(P.dataset.head)], y);
      return;
    }
    const F = dn(y);
    if (!F || !n.contains(F)) return;
    const U = Number(F.dataset.index), oe = r[U];
    oe && a.activate && a.activate(oe, y, F, U);
  }
  n.addEventListener("click", Fn);
  let or = null;
  const Xr = matchMedia("(prefers-reduced-motion: reduce)");
  function ha(y) {
    const P = En.get(y.target.closest(".tile"));
    for (const U of P?.cards ?? []) U.classList.remove("prompt");
    const F = y.type === "pointerover" && y.pointerType === "mouse" && !Xr.matches ? P?.deck : null;
    F !== or && (or?.open(!1), F?.open(!0), or = F);
  }
  n.addEventListener("pointerover", ha), n.addEventListener("pointerleave", ha);
  const pn = new MutationObserver(p.redraw);
  pn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function Sn(y) {
    const P = a.menu && dn(y);
    if (!P) return;
    const F = Number(P.dataset.index);
    r[F] && a.menu(r[F], y, P, F);
  }
  n.addEventListener("contextmenu", Sn), window.addEventListener("scroll", ra, { passive: !0 });
  let Bn = 0;
  const lr = new ResizeObserver(() => {
    clearTimeout(Bn), Bn = setTimeout(Kr, 100);
  });
  lr.observe(n);
  const Vr = new IntersectionObserver(
    (y) => {
      $ && y.some((P) => P.isIntersecting) && Tt();
    },
    { rootMargin: "0px 0px " + su + "px 0px" }
  );
  Vr.observe(t);
  let Gs = 3, Er = 0;
  function Ea() {
    !a.readAhead || a.sparing || Gs-- <= 0 || (pe = null, d = tb(n, {
      next: (y) => $ ? $t(y) : [],
      colour: Fe,
      arrived: () => {
        d.freshen() && Pt();
      },
      idle: Ht,
      lost: () => {
        d = null, Ma(), Xn(), ot(), Er = setTimeout(() => {
          Ea(), ot();
        }, Sb);
      }
    }));
  }
  return G = n.clientWidth, Tt(), Ea(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(y = null, P = !1) {
      B++, te = !1;
      for (const F of Y?.pictures ?? []) F.complete || F.removeAttribute("src");
      if (a.readAhead && r.length) {
        Y = { order: y, beside: P, pictures: [] }, H = !0, Ut = Rt();
        return;
      }
      H = !1, zn(y, P), Pt(), Tt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(y) {
      const P = typeof y == "number" ? y : null;
      P !== j && (j = P, he(), ie({ total: j }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [y, P] of vt) a.fillHead(P, o[y], et(o[y].at));
      if (a.fill)
        for (const [y, P] of l)
          a.fill(P, r[y]), bt(P);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(y, P = R, F = S, U = T) {
      Y && (Object.assign(Y, { order: F, beside: U }), [F, U] = [S, T]);
      const oe = y === m && F === S && U === T;
      if (!(oe && P === R)) {
        if (oe && (je || jr())) {
          Sr(P);
          return;
        }
        m = y, R = P, C = Os(P), S = F, T = U, G = n.clientWidth, Xn(), ot();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(y) {
      y !== $ && ($ = y, fa(), clearTimeout(nt), y && (window.scrollTo(0, ee), Kr(), Pt(!0), W ? this.refresh() : $e() ? Tt() : ot()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return W = !$, W ? Promise.resolve() : (Y ? this.reset(Y.order, Y.beside) : Ut = Mr(), Ut);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return te = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(y) {
      return { item: r[y], tile: l.get(y) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(y) {
      const P = (U) => U.id === y || U.m?.some((oe) => oe.id === y);
      let F = 0;
      for (; ; ) {
        for (; F < r.length; F++) if (P(r[F])) return F;
        if (w.length) {
          Nn();
          continue;
        }
        if (D) return -1;
        const U = r.length;
        if (await Tt(), r.length === U) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(y) {
      je && (fa(), Pt(!0));
      const P = l.get(y);
      P && (P.classList.add("found"), setTimeout(() => P.classList.remove("found"), Ab));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(y) {
      for (fa(); y >= v && !Q(); ) {
        const oe = v;
        if (await Tt(), v === oe) break;
      }
      const P = s.find((oe) => oe.to > y);
      if (!P) return null;
      const F = Math.max(0, (window.innerHeight - P.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + P.top - F)), Pt(!0);
      const U = l.get(y);
      return U ? { item: r[y], tile: U } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: fa,
    unfold: Nn,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(y) {
      l.get(y)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(y) {
      Gr = y;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(y) {
      const P = B, F = Dr(r, y, S);
      let U = y;
      for (; !fi(r, U, S); ) U--;
      for (; ; ) {
        const oe = et(U), we = r.length;
        if (Q() || U + oe.length < we - Ui) return { from: U, day: F, items: oe };
        if (await Tt(), P !== B || r.length === we) return { from: y, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(y, P) {
      return r.slice(Math.min(y, P), Math.max(y, P) + 1);
    },
    destroy() {
      B++, $ = !1, n.removeEventListener("click", Fn), n.removeEventListener("pointerover", ha), n.removeEventListener("pointerleave", ha), pn.disconnect(), p.destroy(), n.removeEventListener("contextmenu", Sn), clearTimeout(nt), n.removeEventListener("pointerdown", St), window.removeEventListener("pointermove", Dt), window.removeEventListener("pointerup", Vt), window.removeEventListener("pointercancel", Vt), window.removeEventListener("scroll", ra), lr.disconnect(), Vr.disconnect(), clearTimeout(Bn), clearTimeout(Ce), clearTimeout(Er), cancelAnimationFrame(At), cancelAnimationFrame(ae), Ma(), d?.destroy(), cancelAnimationFrame(Ia), Qn?.remove();
    }
  };
}
var qb = /* @__PURE__ */ E("<small> </small>"), Ub = /* @__PURE__ */ E('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), Wb = /* @__PURE__ */ E('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function vu(n, t) {
  jt(t, !0);
  let a = se(t, "key", 3, ""), r = se(t, "grouped", 3, ""), s = se(t, "total", 3, null), o = se(t, "triage", 3, !1), l = se(t, "look", 3, "plain"), i = se(t, "tall", 3, Ys), c = se(t, "active", 3, !0), u = se(t, "dated", 3, null), d = se(t, "dates", 3, "above"), p = se(t, "excludedDirs", 19, () => []), v = se(t, "selecting", 3, !1), w = se(t, "selectedKeys", 19, () => []), k = se(t, "onActivate", 3, () => {
  }), _ = se(t, "onMenu", 3, null), m = se(t, "onDay", 3, () => {
  }), x = se(t, "onOverride", 3, async () => null), S = se(t, "onExcludeFolder", 3, () => {
  }), T = se(t, "onState", 3, () => {
  }), R = se(t, "onSweepStart", 3, () => {
  }), C = se(t, "onSweepMove", 3, () => {
  }), A = se(t, "onSweepEnd", 3, () => {
  }), z = /* @__PURE__ */ V(null), j = /* @__PURE__ */ V(null), I = /* @__PURE__ */ V(null), M = null, D = "", H = "";
  const G = /* @__PURE__ */ q(() => new Set(w())), B = { null: "exclude", exclude: "include", include: "clear" };
  function ae(J) {
    const be = J.toLowerCase().startsWith(Bs.toLowerCase()) ? J.slice(Bs.length + 1) : J;
    return be.length > 64 ? "…" + be.slice(-64) : be;
  }
  function ie(J) {
    const be = document.createElement("div");
    be.className = "tile-path", J.appendChild(be);
    const Be = document.createElement("button");
    Be.className = "chip", Be.type = "button", J.appendChild(Be);
    const et = document.createElement("button");
    et.className = "dirchip", et.type = "button", et.textContent = "Exclude folder", J.appendChild(et);
  }
  function $(J, be) {
    const Be = J.querySelector(".tile-path");
    Be && (Be.textContent = be.p ? ae(be.p) : "");
    const et = J.querySelector(".dirchip");
    if (et) {
      const mt = Od(be.p ?? ""), ut = mt !== "" && Hi(p(), mt);
      et.hidden = mt === "", et.disabled = ut, et.dataset.state = ut ? "exclude" : "none", et.title = ut ? `Already excluded: ${mt}` : `Exclude everything in ${mt}, subfolders too`;
    }
    const gt = J.querySelector(".chip");
    gt && (gt.dataset.state = be.o || "none", gt.textContent = be.o === "exclude" ? "Excluded" : be.o === "include" ? "Kept" : "Exclude this file", gt.title = be.o === "exclude" ? "You excluded this file. Click to keep it" : be.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const ee = /* @__PURE__ */ q(() => d() === "off" ? null : u()), de = /* @__PURE__ */ q(() => d() === "beside"), W = T_();
  let Y = !0, te = !1;
  function Q() {
    if (Y && e(z).clientWidth > 0) {
      const J = Os(i());
      W.update(M.itemsBetween(0, 1 / 0), e(z).clientWidth, l(), te, e(ee), e(de), J), Y = !1;
    }
    return W;
  }
  const ye = (J) => c() ? Q().dayAt(J) : void 0;
  let xe = /* @__PURE__ */ V(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function ue() {
    Y = !0, e(ee) && requestIdleCallback(() => {
      e(z) && e(ee) && g(xe, Q() && te ? W.months() : []);
    });
  }
  let he = null;
  function ke(J) {
    const be = J.target.closest(".tile");
    if (!be || J.ctrlKey || J.altKey || J.metaKey) return;
    const Be = Number(be.dataset.index);
    if (J.key === "Tab" && J.shiftKey) {
      e(I).tabIndex = -1, setTimeout(() => e(I).tabIndex = 0);
      return;
    }
    if (J.key === "Enter" || J.key === " " && v()) {
      J.preventDefault(), J.repeat || k()(M.at(Be).item, be, Be, J.shiftKey);
      return;
    }
    const et = Q().step(Be, J.key, window.innerHeight - e(z).offsetTop, he);
    et && (J.preventDefault(), he = et.goal, et.at !== Be && Ve(et.at));
  }
  async function Ve(J) {
    Z(J), M.at(J).tile || await M.walkTo(J), M.focus(J);
  }
  function Z(J) {
    const { top: be, height: Be, lead: et } = W.rowOf(J), gt = be - et, mt = Be + et, ut = v() ? 78 : 14, At = gt + mt + e(z).offsetTop + ut - window.innerHeight;
    window.scrollY > gt ? window.scrollTo(0, gt) : window.scrollY < At && window.scrollTo(0, At);
  }
  function me() {
    M.finishZoom();
    const J = Q().firstBelow(window.scrollY);
    J >= 0 && Ve(J);
  }
  function ce(J) {
    const be = J.target.closest(".tile"), Be = be && M.at(Number(be.dataset.index)).item;
    if (!Be) return;
    const et = Be.d ? mr(Be.d) : "No date";
    be.setAttribute("role", "button"), be.setAttribute("aria-label", Be.n > 1 ? `${et}, stack of ${Be.n}` : et);
  }
  function ge() {
    e(I).tabIndex = 0, e(I).addEventListener("focus", me), e(z).addEventListener("keydown", ke), e(z).addEventListener("pointerdown", () => he = null), e(z).addEventListener("focusin", ce);
  }
  function Je(J) {
    const be = document.createElement("span");
    be.className = "tick", J.appendChild(be);
  }
  function tt(J, be) {
    J.dataset.selected = e(G).has(sl(be)) ? "on" : "off";
  }
  function He() {
    const J = document.createElement("div");
    J.className = "day", J.setAttribute("role", "heading"), J.setAttribute("aria-level", "2");
    const be = document.createElement("button");
    be.type = "button", be.className = "day-name", be.tabIndex = -1;
    const Be = document.createElement("button");
    return Be.type = "button", Be.className = "day-all", Be.tabIndex = -1, J.append(be, Be), J;
  }
  function Ne(J, be, Be, et) {
    const gt = _p(be, Be);
    J.replaceChildren(...["date", "weekday", "month", "year"].map((mt) => {
      const ut = document.createElement("span");
      return ut.className = mt, ut.textContent = gt[mt], ut;
    })), J.classList.toggle("first", Be), J.classList.toggle("leads", et);
  }
  let Qe = /* @__PURE__ */ V(
    null
    // the next part that is folded away
  ), Te = /* @__PURE__ */ V(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function Ke(J, be) {
    const Be = e(Te).find((mt) => mt.t === be), et = document.createElement("strong");
    et.textContent = Be?.title ?? "";
    const gt = document.createElement("span");
    gt.textContent = Be?.about ?? "", J.replaceChildren(et, ` ${Be?.photos.toLocaleString() ?? ""}`, gt), J.title = "";
  }
  function lt(J, { day: be, month: Be, w: et, beside: gt, leads: mt, part: ut = 0 }, At) {
    J.classList.toggle("beside", gt === !0), J.classList.toggle("part", ut > 0);
    const [Ce, ht] = J.children;
    if (Ce.disabled = ut > 0, ut) return Ke(Ce, ut);
    gt ? Ne(Ce, be, Be, mt) : Ce.replaceChildren(...bp(be, Be, et).flatMap(([Xt, Se], Ee) => {
      const Le = document.createElement("strong");
      return Le.textContent = Xt, [Ee ? " · " : "", Le, Se && " " + Se];
    }));
    const It = be ? mr(be) : "No date";
    Ce.title = v() || !be ? "" : `See only ${It}`;
    const Pt = v() ? At.filter((Xt) => e(G).has(sl(Xt))).length : 0, yt = Pt ? Pt === At.length ? "all" : "some" : "none";
    ht.dataset.state = yt, ht.title = yt === "all" ? "Deselect the whole day" : "Select the whole day", ht.setAttribute("aria-label", `Select the whole day, ${It}`), ht.setAttribute("aria-pressed", yt === "some" ? "mixed" : String(yt === "all"));
  }
  bn(() => (M = Hb(e(z), e(j), {
    fetchPage: (J) => t.fetchPage(J),
    thumbHash: Bi,
    average: Zp,
    readAhead: !o(),
    sparing: mn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? ie : Je,
    fill: o() ? $ : tt,
    look: wn(() => l()),
    tall: wn(() => i()),
    order: wn(() => e(ee)),
    beside: wn(() => e(de)),
    folded: (J, be) => {
      g(Qe, J, !0), g(Te, be ?? []);
    },
    makeHead: He,
    fillHead: lt,
    head: ({ day: J, at: be, part: Be }, et) => {
      !Be && et.target.closest(".day-all, .day-name") && m()(J, be);
    },
    laid: ue,
    menu: _() ? (J, be, Be, et) => {
      be.preventDefault(), _()(J, Be, et, be.clientX, be.clientY);
    } : null,
    onState: (J) => {
      te = J.exhausted ?? te, ue(), T()(J);
    },
    sweepStart: (J, be) => R()(J, be),
    sweepMove: (J) => C()(J),
    sweepEnd: () => A()(),
    activate: async (J, be, Be, et) => {
      if (be.target.closest(".dirchip")) {
        S()(J);
        return;
      }
      if (!be.target.closest(".chip")) {
        k()(J, Be, et, be.shiftKey);
        return;
      }
      const gt = B[J.o ?? "null"];
      J.o = await x()(J, gt), $(Be, J);
    }
  }), D = a(), H = r(), M.setSweeping(v()), M.setActive(c()), o() || ge(), () => M?.destroy())), zt(() => {
    M?.setSweeping(v());
  }), zt(() => {
    const J = a(), be = r(), Be = s(), et = c(), gt = l(), mt = i(), ut = e(ee), At = e(de);
    M && (M.setActive(et), et && (Y = !0, J !== D ? (D = J, g(xe, []), M.setLook(gt, mt), M.reset(ut, At)) : (M.setLook(gt, mt, ut, At), be !== H && M.regroup()), H = be, Be !== null && M.setTotal(Be)));
  });
  function _t() {
    M?.finishZoom();
  }
  function Ie(J) {
    return M?.walkTo(J);
  }
  function Ze() {
    return M?.refresh();
  }
  function pe(J) {
    return M?.at(J);
  }
  function _e(J) {
    M?.focus(J);
  }
  async function Re(J) {
    return await M?.indexOf(J) ?? -1;
  }
  function qe(J) {
    M?.flash(J);
  }
  function nt(J, be) {
    return M?.itemsBetween(J, be) ?? [];
  }
  async function wt(J) {
    return await M?.dayAround(J) ?? { from: J, day: null, items: [] };
  }
  let Et = "";
  zt(() => {
    const J = p().join(`
`);
    !M || J === Et || (Et = J, M.refill());
  });
  let le = null, ne = !1;
  zt(() => {
    const J = w(), be = v();
    !M || J === le && be === ne || (le = J, ne = be, M.refill());
  });
  var Ae = {
    finishZoom: _t,
    walkTo: Ie,
    refresh: Ze,
    tileAt: pe,
    focusTile: _e,
    indexOf: Re,
    flash: qe,
    itemsBetween: nt,
    dayAround: wt
  }, De = Wb();
  Ct("resize", _n, () => Y = !0);
  var it = Xe(De);
  {
    var bt = (J) => {
      {
        let be = /* @__PURE__ */ q(() => !c());
        C_(J, {
          dayAt: ye,
          get months() {
            return e(xe);
          },
          get hidden() {
            return e(be);
          }
        });
      }
    };
    K(it, (J) => {
      e(ee) && J(bt);
    });
  }
  var Fe = h(it, 2);
  Gn(Fe, (J) => g(I, J), () => e(I));
  var Oe = h(Fe, 2);
  let ct;
  var vt = f(Oe);
  Gn(vt, (J) => g(j, J), () => e(j)), Gn(Oe, (J) => g(z, J), () => e(z));
  var kt = h(Oe, 2);
  {
    var pt = (J) => {
      const be = /* @__PURE__ */ q(() => e(Te).find((yt) => yt.t === e(Qe))), Be = /* @__PURE__ */ q(() => e(Te).filter((yt) => yt.t > e(Qe)));
      var et = Ub(), gt = f(et), mt = f(gt), ut = h(mt), At = f(ut), Ce = h(gt, 2), ht = f(Ce), It = h(Ce, 2);
      {
        var Pt = (yt) => {
          var Xt = qb(), Se = f(Xt);
          N((Ee) => L(Se, `Then ${Ee ?? ""}`), [
            () => e(Be).map((Ee) => `${Ee.photos.toLocaleString()} ${Ee.title.toLowerCase()}`).join(", ")
          ]), b(yt, Xt);
        };
        K(It, (yt) => {
          e(Be).length && yt(Pt);
        });
      }
      N(
        (yt, Xt) => {
          L(mt, `Show ${yt ?? ""} more: `), L(At, Xt), L(ht, e(be)?.about);
        },
        [
          () => e(be)?.photos.toLocaleString(),
          () => e(be)?.title.toLowerCase()
        ]
      ), X("click", gt, () => M.unfold()), b(J, et);
    };
    K(kt, (J) => {
      e(Qe) !== null && c() && J(pt);
    });
  }
  return N(() => {
    ve(Fe, "hidden", !c()), ct = Ye(Oe, 1, "canvas", null, ct, { selecting: v() }), ve(Oe, "hidden", !c());
  }), b(n, De), Ft(Ae);
}
Bt(["click"]);
const ff = "photos.stack", pu = { on: !0, level: null };
function Yb(n) {
  let t = null;
  try {
    t = JSON.parse(n ?? "");
  } catch {
    return { ...pu };
  }
  return t === null || typeof t != "object" ? { ...pu } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Kb() {
  return Yb(localStorage.getItem(ff));
}
function gu({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(ff, JSON.stringify(a)), a;
}
function Gb(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function ql(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var Xb = /* @__PURE__ */ E('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Vb = /* @__PURE__ */ E('<th class="num svelte-1v3p82v"> </th>'), Jb = /* @__PURE__ */ Zn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Zb = /* @__PURE__ */ E('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Qb = /* @__PURE__ */ Zn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), $b = /* @__PURE__ */ E('<button type="button" class="pick svelte-1v3p82v"> </button>'), ey = /* @__PURE__ */ E('<td class="num svelte-1v3p82v"> </td>'), ty = /* @__PURE__ */ E('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), ny = /* @__PURE__ */ E('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function ay(n, t) {
  jt(t, !0);
  let a = se(t, "rows", 19, () => []), r = se(t, "rules", 19, () => []), s = se(t, "root", 3, null), o = se(t, "picked", 3, null), l = se(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ q(() => t.screen.rule !== !1);
  function c(k) {
    const _ = t.screen.id === 0 && r().find((m) => m.predicate === k.key)?.term;
    return _ ? tl(_) : t.screen.label ? t.screen.label(k) : k.key;
  }
  const u = /* @__PURE__ */ q(() => new Map(a().map((k) => [
    k.key,
    t.screen.rule === !1 ? null : Cd(r(), t.screen.toRule(k, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var p = ta(), v = Xe(p);
  {
    var w = (k) => {
      var _ = ny(), m = f(_), x = f(m), S = f(x);
      {
        var T = (I) => {
          var M = Xb();
          b(I, M);
        };
        K(S, (I) => {
          e(i) && I(T);
        });
      }
      var R = h(S), C = f(R), A = h(R, 3);
      {
        var z = (I) => {
          var M = Vb(), D = f(M);
          N(() => L(D, t.screen.heading[1])), b(I, M);
        };
        K(A, (I) => {
          t.screen.heading[1] && I(z);
        });
      }
      var j = h(m);
      xt(j, 21, a, Fa, (I, M, D) => {
        const H = /* @__PURE__ */ q(() => e(u).get(e(M).key));
        var G = ty();
        let B;
        var ae = f(G);
        {
          var ie = (Z) => {
            const me = /* @__PURE__ */ q(() => l().has(e(M).key));
            var ce = Zb(), ge = f(ce);
            let Je;
            var tt = f(ge);
            {
              var He = (Ne) => {
                var Qe = Jb();
                b(Ne, Qe);
              };
              K(tt, (Ne) => {
                e(me) && Ne(He);
              });
            }
            N(
              (Ne) => {
                Je = Ye(ge, 1, "check svelte-1v3p82v", null, Je, { on: e(me) }), ve(ge, "aria-checked", e(me)), ve(ge, "aria-label", `Tick ${Ne ?? ""}`);
              },
              [() => c(e(M))]
            ), X("click", ge, (Ne) => {
              Ne.stopPropagation(), t.oncheck(e(M), D, Ne.shiftKey);
            }), b(Z, ce);
          };
          K(ae, (Z) => {
            e(i) && Z(ie);
          });
        }
        var $ = h(ae), ee = f($), de = f(ee);
        {
          var W = (Z) => {
            var me = Qb(), ce = f(me);
            N(() => {
              ve(me, "aria-label", d[e(H)]), ve(ce, "d", e(H) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), b(Z, me);
          };
          K(de, (Z) => {
            e(H) && Z(W);
          });
        }
        var Y = h(ee, 2);
        {
          var te = (Z) => {
            var me = $b(), ce = f(me);
            N(
              (ge) => {
                ve(me, "aria-pressed", o() === e(M).key), L(ce, ge);
              },
              [() => c(e(M))]
            ), b(Z, me);
          }, Q = (Z) => {
            var me = fn();
            N((ce) => L(me, ce), [() => c(e(M))]), b(Z, me);
          };
          K(Y, (Z) => {
            t.screen.sheet !== !1 ? Z(te) : Z(Q, -1);
          });
        }
        var ye = h($), xe = f(ye), ue = h(ye), he = f(ue), ke = h(ue);
        {
          var Ve = (Z) => {
            var me = ey(), ce = f(me);
            N(() => L(ce, e(M).detail ?? "")), b(Z, me);
          };
          K(ke, (Z) => {
            t.screen.heading[1] && Z(Ve);
          });
        }
        N(
          (Z, me) => {
            B = Ye(G, 1, "svelte-1v3p82v", null, B, {
              picked: o() === e(M).key,
              clickable: t.screen.sheet !== !1
            }), Ye(ee, 1, `mark ${e(H) ?? "" ?? ""}`, "svelte-1v3p82v"), ve(ee, "title", d[e(H)] ?? ""), L(xe, Z), L(he, me);
          },
          [() => ft(e(M).paths), () => na(e(M).bytes)]
        ), X("click", G, () => t.onpick(e(M))), b(I, G);
      }), N(() => L(C, t.screen.heading[0] ?? "")), b(k, _);
    };
    K(v, (k) => {
      a().length && k(w);
    });
  }
  b(n, p), Ft();
}
Bt(["click"]);
var ry = /* @__PURE__ */ Zn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), sy = /* @__PURE__ */ E('<button class="menu svelte-1q6vvua"> </button>'), oy = /* @__PURE__ */ E('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), ly = /* @__PURE__ */ E('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function mu(n, t) {
  jt(t, !0);
  let a = se(t, "error", 3, !1), r = se(t, "action", 3, null), s = se(t, "onclose", 3, () => {
  });
  const o = () => r() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), a() || (l = setTimeout(s(), o()));
  }
  bn(() => (c(), i));
  var u = ly();
  let d;
  var p = f(u);
  {
    var v = (T) => {
      var R = ry();
      b(T, R);
    };
    K(p, (T) => {
      a() && T(v);
    });
  }
  var w = h(p, 2), k = f(w), _ = h(w, 2);
  {
    var m = (T) => {
      var R = sy(), C = f(R);
      N(() => L(C, r().label)), X("click", R, () => {
        r().run(), s()();
      }), b(T, R);
    };
    K(_, (T) => {
      r() && T(m);
    });
  }
  var x = h(_, 2);
  {
    var S = (T) => {
      var R = oy();
      X("click", R, () => s()()), b(T, R);
    };
    K(x, (T) => {
      a() && T(S);
    });
  }
  Rn(u, (T) => Pn?.(T)), N(() => {
    d = Ye(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), L(k, t.text);
  }), Ct("pointerenter", u, i), Ct("pointerleave", u, c), X("focusin", u, i), X("focusout", u, c), ka(1, u, () => Fs, () => ({ duration: 180 })), ka(2, u, () => Fs, () => ({ duration: 120 })), b(n, u), Ft();
}
Bt(["focusin", "focusout", "click"]);
var iy = /* @__PURE__ */ Zn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), cy = /* @__PURE__ */ E('<button class="twisty svelte-pucy57"><!></button>'), uy = /* @__PURE__ */ E('<span class="twisty svelte-pucy57"></span>'), dy = /* @__PURE__ */ E('<span class="name root svelte-pucy57"> </span>'), fy = /* @__PURE__ */ E('<button class="name svelte-pucy57"> </button>'), hy = /* @__PURE__ */ E('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), vy = /* @__PURE__ */ E('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), py = /* @__PURE__ */ E('<div class="note svelte-pucy57"> </div>'), gy = /* @__PURE__ */ E('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), my = /* @__PURE__ */ E('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), wy = /* @__PURE__ */ E('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function _y(n, t) {
  jt(t, !0);
  let a = se(t, "version", 3, 0), r = se(t, "excludedDirs", 19, () => []), s = se(t, "picked", 3, null), o = se(t, "busy", 3, !1), l = /* @__PURE__ */ V(qt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ V(qt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ V(qt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ V(qt(/* @__PURE__ */ new Set()));
  async function d(x) {
    g(c, new Set(e(c)).add(x), !0);
    const S = await t.onload(x), T = new Map(e(l)), R = new Set(e(u));
    S ? (T.set(x, S), R.delete(x)) : R.add(x), g(l, T, !0), g(u, R, !0), g(c, new Set([...e(c)].filter((C) => C !== x)), !0);
  }
  function p(x) {
    if (e(i).has(x)) {
      g(i, new Set([...e(i)].filter((S) => S !== x)), !0);
      return;
    }
    g(i, new Set(e(i)).add(x), !0), e(l).has(x) || d(x);
  }
  let v = -1;
  zt(() => {
    const x = a();
    if (x !== v) {
      v = x, e(i).has(t.root) || g(i, new Set(e(i)).add(t.root), !0);
      for (const S of e(i)) d(S);
    }
  });
  const w = /* @__PURE__ */ q(() => {
    const x = [], S = (A, z, j, I, M, D) => {
      const H = e(l).get(A), G = e(i).has(A);
      if (x.push({
        key: A,
        name: z,
        depth: j,
        paths: I,
        bytes: M,
        deeper: D,
        expanded: G,
        here: H?.here ?? null,
        truncated: !!H?.truncated,
        loading: e(c).has(A),
        failed: e(u).has(A),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Hi(r(), A)
      }), !(!G || !H))
        for (const B of H.children)
          S(B.path, B.name, j + 1, B.paths, B.bytes, B.deeper);
    }, T = e(l).get(t.root), R = T ? T.children.reduce((A, z) => A + z.paths, 0) + T.here.paths : 0, C = T ? T.children.reduce((A, z) => A + z.bytes, 0) + T.here.bytes : 0;
    return S(t.root, t.root, 0, R, C, !0), x;
  }), k = 8;
  var _ = wy(), m = h(f(_), 2);
  xt(m, 17, () => e(w), (x) => x.key, (x, S) => {
    var T = my(), R = Xe(T);
    let C;
    var A = f(R);
    let z;
    var j = h(A, 2);
    {
      var I = (ue) => {
        var he = cy(), ke = f(he);
        {
          var Ve = (me) => {
            var ce = fn("…");
            b(me, ce);
          }, Z = (me) => {
            var ce = iy(), ge = f(ce);
            N(() => ve(ge, "d", e(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), b(me, ce);
          };
          K(ke, (me) => {
            e(S).loading ? me(Ve) : me(Z, -1);
          });
        }
        N(() => {
          ve(he, "aria-expanded", e(S).expanded), ve(he, "aria-label", `${e(S).expanded ? "Close" : "Open"} ${e(S).name ?? ""}`), ve(he, "title", e(S).expanded ? "Close" : "Open");
        }), X("click", he, () => p(e(S).key)), b(ue, he);
      }, M = (ue) => {
        var he = uy();
        b(ue, he);
      };
      K(j, (ue) => {
        e(S).deeper ? ue(I) : ue(M, -1);
      });
    }
    var D = h(j, 2);
    {
      var H = (ue) => {
        var he = dy(), ke = f(he);
        N(() => L(ke, e(S).key)), b(ue, he);
      }, G = (ue) => {
        var he = fy(), ke = f(he);
        N(() => {
          ve(he, "title", `Show the kept files in ${e(S).key ?? ""}`), L(ke, e(S).name);
        }), X("click", he, () => t.onpick(e(S))), b(ue, he);
      };
      K(D, (ue) => {
        e(S).depth === 0 ? ue(H) : ue(G, -1);
      });
    }
    var B = h(D, 2), ae = f(B), ie = h(B, 2), $ = f(ie), ee = h(ie, 2), de = f(ee);
    {
      var W = (ue) => {
        var he = hy();
        N(() => {
          he.disabled = o() || e(S).excluded, ve(he, "aria-label", `Exclude ${e(S).name ?? ""}`), ve(he, "title", e(S).excluded ? "Already excluded" : `Exclude everything in ${e(S).key}, subfolders included. Saved at once.`);
        }), X("click", he, () => t.onexclude(e(S))), b(ue, he);
      };
      K(de, (ue) => {
        e(S).depth > 0 && ue(W);
      });
    }
    var Y = h(R, 2);
    {
      var te = (ue) => {
        var he = vy();
        let ke;
        N((Ve) => ke = Jt(he, "", ke, Ve), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
          })
        ]), b(ue, he);
      }, Q = (ue) => {
        var he = py();
        let ke;
        var Ve = f(he);
        N(
          (Z, me, ce) => {
            ke = Jt(he, "", ke, Z), L(Ve, `${me ?? ""} files directly inside · ${ce ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
            }),
            () => ft(e(S).here.paths),
            () => na(e(S).here.bytes)
          ]
        ), b(ue, he);
      };
      K(Y, (ue) => {
        e(S).expanded && e(S).failed ? ue(te) : e(S).expanded && e(S).here && e(S).here.paths > 0 && ue(Q, 1);
      });
    }
    var ye = h(Y, 2);
    {
      var xe = (ue) => {
        var he = gy();
        let ke;
        N((Ve) => ke = Jt(he, "", ke, Ve), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
          })
        ]), b(ue, he);
      };
      K(ye, (ue) => {
        e(S).truncated && ue(xe);
      });
    }
    N(
      (ue, he, ke) => {
        C = Ye(R, 1, "row svelte-pucy57", null, C, {
          picked: s() === e(S).key,
          gone: e(S).excluded
        }), z = Jt(A, "", z, ue), L(ae, he), L($, ke);
      },
      [
        () => ({ width: `${Math.min(e(S).depth, k) * 11}px` }),
        () => ft(e(S).paths),
        () => na(e(S).bytes)
      ]
    ), b(x, T);
  }), b(n, _), Ft();
}
Bt(["click"]);
var by = /* @__PURE__ */ E('<button title="Back to its default">↺</button>'), yy = /* @__PURE__ */ E('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), xy = /* @__PURE__ */ E('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), ky = /* @__PURE__ */ E('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Sy = /* @__PURE__ */ E('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), My = /* @__PURE__ */ E('<li><code class="svelte-1hh0fwb"> </code> </li>'), Ey = /* @__PURE__ */ E(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
        setting back. The default is the studio's own for everything upstream has a control for,
        and this build's for the nine it has not — the saturation, the count pane's height, the
        three placement numbers, and then the control fill, the control text and that pane's own
        ground and ink. The two buttons at the bottom move the whole material at once.</p> <!> <p class="note svelte-1hh0fwb"> </p> <button class="ghost flip svelte-1hh0fwb"> </button> <!> <section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb">Blur edge</h2> <p class="note svelte-1hh0fwb">Upstream chooses per pixel between a sharp and a pre-blurred copy of the backdrop.
          One backdrop filter cannot vary across a pane, so what this switches is the same
          question about the same two images: on, the rim lenses the blurred backdrop; off, it
          lenses the sharp one and the blur that follows softens the result.</p> <div><label class="check svelte-1hh0fwb"><input type="checkbox"/> <span class="name svelte-1hh0fwb">Blur at the edge</span></label> <!></div></section> <section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb">Not here</h2> <p class="note svelte-1hh0fwb">Controls its editor has that a header has nowhere to put.</p> <ul class="absent svelte-1hh0fwb"></ul></section> <section class="export svelte-1hh0fwb"><h2 class="svelte-1hh0fwb">Export</h2> <p class="note svelte-1hh0fwb">Paste this back into the conversation to have it become the shipped material. Studio
          defaults puts the nine settings upstream has no control for — the saturation, the count
          pane's height, the three placement numbers, the control fill, the control text and the
          count's own two colours — back to what ships, there being nothing else for them to go
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Ty = /* @__PURE__ */ E('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Ay(n, t) {
  jt(t, !0);
  const a = "photos.glass", r = [
    {
      title: "Refraction",
      note: "The displacement map: how wide the bevel is, how hard it bends, and how far red goes past blue. Thickness is capped at a bar-height's worth of band — about 22px on a 56px bar — because a rim as deep as the pane is not a rim, it is a lens, and it smears the text. Past that the slider moves and the pane does not.",
      rows: [
        ["refThickness", "Thickness", 1, 80, 0.01],
        ["refFactor", "IOR", 1, 4, 0.01],
        ["refDispersion", "Dispersion", 0, 50, 0.01]
      ]
    },
    {
      title: "Fresnel",
      note: "The flat rim. Range is the band's width, hardness is how much of it is a soft edge, factor is how bright.",
      rows: [
        ["refFresnelRange", "Range", 0, 100, 0.01],
        ["refFresnelHardness", "Hardness", 0, 100, 0.01],
        ["refFresnelFactor", "Factor", 0, 100, 0.01]
      ]
    },
    {
      title: "Glare",
      note: "The angular rim, read off the surface normal: two opposite lobes, the far one dimmed by Opposite, and a dark notch at each of the two corners between them. Angle turns the pair; at the shipped -45 the notches sit top-right and bottom-left. Convergence is the exponent the lobe is taken to, so low is a rim lit the whole way round and high is two hot corners.",
      rows: [
        ["glareRange", "Range", 0, 100, 0.01],
        ["glareHardness", "Hardness", 0, 100, 0.01],
        ["glareFactor", "Factor", 0, 120, 0.01],
        ["glareConvergence", "Convergence", 0, 100, 0.01],
        ["glareOppositeFactor", "Opposite", 0, 100, 0.01],
        ["glareAngle", "Angle", -180, 180, 0.01]
      ]
    },
    {
      title: "Blur",
      note: "Studio opens on 1, which is a clear pane. Everything under this header is a photograph, so what ships is 18.",
      rows: [["blurRadius", "Radius", 1, 200, 1]]
    },
    {
      title: "Saturation",
      note: "Not upstream's — its shader has no saturation term at all, and this was a literal 200% in the stylesheet with a second 170% on the panels until it was asked what it was for. It multiplies the chroma of whatever photograph is behind the pane, so past a point the header stops being glass over a photograph and becomes a more colourful copy of one. 100 leaves the backdrop its own colour. The panels take this same number — saturation is not a depth. No studio value, so the default is what ships.",
      rows: [["saturation", "Amount", 0, 300, 1]]
    },
    {
      title: "Shadow",
      note: "Y is upstream's sign — negative puts the shadow below the pane. Scroll before judging any of these: the bar and the count carry none of their shadow until a photograph is under them, all of it once one has passed under the whole pane, and the four numbers here only say what the whole of it is.",
      rows: [
        ["shadowExpand", "Expand", 2, 100, 0.01],
        ["shadowFactor", "Factor", 0, 100, 0.01],
        ["shadowX", "Offset X", -20, 20, 0.01],
        ["shadowY", "Offset Y", -20, 20, 0.01]
      ]
    },
    {
      title: "Shape",
      note: "Radius in pixels, clamped by the browser to half the shorter side — on a 56px bar anything past 28 is the same capsule. Roundness is the superellipse exponent: 2 is the ordinary circular corner, 4 is a squircle, 7 is nearly square. CSS takes the logarithm of it rather than the exponent, so the painted corner and the one the map refracts are the same corner.",
      rows: [
        ["shapeRadius", "Radius", 1, 100, 0.1],
        ["shapeRoundness", "Roundness", 2, 7, 0.01]
      ]
    },
    {
      title: "Count height",
      note: "The only size in this material, and it belongs to the count pane alone: the bar is as tall as the pills in it and grows when the chips wrap, but the count holds one number and nothing that has to fit beside it. It ships at the bar's own 56, so the two start level; below that it centres against the bar, above it the whole header grows. The floor is 30 — the height of the sort, Filters and Triage pills themselves, which is as short as a pane holding a line of text can honestly be. No studio value — its shapeHeight sizes a demo blob, so the default is what ships.",
      rows: [["tallyHeight", "Height", 30, 160, 1]]
    },
    {
      title: "Placement",
      note: "Where the bar sits and where the photographs start under it. Top and Sides are the bar's own margins and nothing else's, kept as separate numbers because only the top has a photograph scrolling under it. Sides is one number for both edges because the bar is centred, and at the shipped 650 the margin it opens on the left is where the count pane lives — hung off the bar rather than in the row with it, so what is centred in the window is the bar and not the pair. The grid keeps its own 14px from the left, right and bottom of the window whatever Sides says: pulling the floating bar in from the edge is a judgement about the bar, and dragging every photograph sideways with it is not what that judgement was about. Page top is the gap between the bar's bottom edge and the first row of tiles, and it ships at 14 — the same as the grid's own inset, so the space it keeps under the header is the space it keeps from every other edge. So two of these move the photographs and both move them down: Top, because the tiles follow the bar rather than sliding under it, and Page top, because that is what it is for. Sides moves the bar and the count alone. Its slider ends at half this window's width and re-scales when you drag the window, but the bar stops shrinking at 560px and the margin gives way instead, so the last of that range does nothing here. No studio value — its editor's shape controls size a demo blob, so the default is what ships.",
      rows: [
        ["headerTop", "Top", 0, 300, 1],
        ["headerSide", "Sides", 0, (H) => Math.floor(H / 2), 1],
        ["pageTop", "Page top", 0, 300, 1]
      ]
    }
  ], s = {
    tint: {
      title: "Tint",
      note: "Studio's own control, and it opens at alpha 0 — a clear pane, with nothing under the text. This one is per theme, because which way the ground has to move is what the palette decides about this material. It is the bar alone; the panels that drop out of it and the count each have their own, below."
    },
    sheet: {
      title: "Panel tint",
      note: "The ground under the Sort, Filters and Stacks panels and behind the stack overlay. Frosted rather than clear: a panel of small text needs the photograph gone from under it, so this is dark in the dark theme where the bar's tint is clear. No studio value — the default is what ships."
    },
    control: {
      title: "Control fill",
      note: "The pill behind each button in the bar. This is the way out of a transparent pane: put the ground under the words rather than under the whole bar, and the photograph stays visible between them. Hover and open are washes laid over this, so a fill you make solid stays solid. No studio value — the default is what ships."
    },
    ink: {
      title: "Control text",
      note: "Everything written on the bar and its panels: the label colours are fractions of it, so this one number moves them all. The count is written in its own, below. No studio value — the default is what ships."
    },
    tally: {
      title: "Count tint",
      note: "The ground behind the number, which the bar's tint no longer decides. It is the one pane up there that is an answer rather than a control, and the tint that reads under five pills is not necessarily the one a five-digit number wants behind it. Ships equal to the bar's, so the header does not change until you move this."
    },
    tallyInk: {
      title: "Count text",
      note: "The number, the word beside it and the spinner's label, all of them fractions of this one. Separate from the control text because a ground you can move on its own is a ground whose ink has to move with it. No studio value — the default is what ships."
    }
  }, o = [
    ["r", "Red", 255],
    ["g", "Green", 255],
    ["b", "Blue", 255],
    ["a", "Alpha", 1]
  ], l = [
    [
      "renderer, language, Show Step",
      "editor plumbing — this has one renderer and no step view"
    ],
    [
      "bgType",
      "its demo owns its backdrop; here the backdrop is the grid"
    ],
    [
      "shapeWidth, shapeHeight",
      "the bar is sized by its contents and the window; the count pane's own height, and where the row sits in that window, are above"
    ],
    [
      "mergeRate, showShape1, springSizeFactor",
      "the two-blob demo, which is one pane here"
    ]
  ];
  let i = /* @__PURE__ */ V(qt(fv())), c = /* @__PURE__ */ V(!0), u = /* @__PURE__ */ V(!1), d = /* @__PURE__ */ V(qt(Oi())), p = /* @__PURE__ */ V(qt(window.innerWidth));
  const v = (H) => e(d) === "light" ? H.light : H.dark, w = (H) => H in ts ? ts : pr, k = (H) => `rgba(${H.r}, ${H.g}, ${H.b}, ${H.a})`, _ = /* @__PURE__ */ q(() => JSON.stringify(e(i), null, 2));
  bn(() => {
    const H = localStorage.getItem(a);
    if (H)
      try {
        g(i, El(JSON.parse(H)), !0);
        return;
      } catch {
      }
    zi();
  });
  function m(H) {
    g(i, El({ ...e(i), ...H }), !0), localStorage.setItem(a, JSON.stringify(e(i))), g(u, !1);
  }
  function x(H) {
    g(i, El(H), !0), localStorage.setItem(a, JSON.stringify(e(i))), g(u, !1);
  }
  function S(H) {
    m({ [H]: w(H)[H] });
  }
  function T() {
    g(d, Ci(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function R() {
    await navigator.clipboard.writeText(e(_)), g(u, !0);
  }
  var C = Ty();
  let A;
  var z = f(C), j = h(f(z), 4), I = f(j), M = h(z, 2);
  {
    var D = (H) => {
      var G = Ey();
      {
        const Je = (He, Ne = Qt, Qe = Qt, Te = Qt) => {
          var Ke = by();
          let lt;
          N(() => {
            lt = Ye(Ke, 1, "undo svelte-1hh0fwb", null, lt, { idle: !Qe() }), ve(Ke, "aria-label", `Reset ${Ne() ?? ""}`);
          }), X("click", Ke, function(..._t) {
            Te()?.apply(this, _t);
          }), b(He, Ke);
        };
        var B = h(f(G), 2);
        xt(B, 17, () => r, Fa, (He, Ne) => {
          var Qe = xy(), Te = f(Qe), Ke = f(Te), lt = h(Te, 2), _t = f(lt), Ie = h(lt, 2);
          xt(Ie, 17, () => e(Ne).rows, Fa, (Ze, pe) => {
            var _e = /* @__PURE__ */ q(() => cs(e(pe), 5));
            let Re = () => e(_e)[0], qe = () => e(_e)[1], nt = () => e(_e)[2], wt = () => e(_e)[3], Et = () => e(_e)[4];
            const le = /* @__PURE__ */ q(() => e(i)[Re()] !== w(Re())[Re()]), ne = /* @__PURE__ */ q(() => typeof wt() == "function" ? wt()(e(p)) : wt());
            var Ae = yy();
            let De;
            var it = f(Ae), bt = f(it), Fe = h(it, 2), Oe = h(Fe, 2), ct = h(Oe, 2);
            Je(ct, qe, () => e(le), () => () => S(Re())), N(() => {
              De = Ye(Ae, 1, "row svelte-1hh0fwb", null, De, { moved: e(le) }), L(bt, qe()), ve(Fe, "min", nt()), ve(Fe, "max", e(ne)), ve(Fe, "step", Et()), ve(Fe, "aria-label", qe()), vr(Fe, e(i)[Re()]), ve(Oe, "min", nt()), ve(Oe, "max", e(ne)), ve(Oe, "step", Et()), ve(Oe, "aria-label", `${qe() ?? ""} value`), vr(Oe, e(i)[Re()]);
            }), X("input", Fe, (vt) => m({ [Re()]: Number(vt.currentTarget.value) })), X("input", Oe, (vt) => m({ [Re()]: Number(vt.currentTarget.value) })), b(Ze, Ae);
          }), N(() => {
            L(Ke, e(Ne).title), L(_t, e(Ne).note);
          }), b(He, Qe);
        });
        var ae = h(B, 2), ie = f(ae), $ = h(ae, 2), ee = f($), de = h($, 2);
        xt(de, 17, () => dv, Fa, (He, Ne) => {
          const Qe = /* @__PURE__ */ q(() => v(e(Ne))), Te = /* @__PURE__ */ q(() => e(i)[e(Qe)]), Ke = /* @__PURE__ */ q(() => e(Ne).base[e(Qe)]);
          var lt = Sy(), _t = f(lt), Ie = f(_t), Ze = h(Ie), pe = f(Ze), _e = h(_t, 2), Re = f(_e), qe = h(_e, 2);
          xt(qe, 17, () => o, Fa, (le, ne) => {
            var Ae = /* @__PURE__ */ q(() => cs(e(ne), 3));
            let De = () => e(Ae)[0], it = () => e(Ae)[1], bt = () => e(Ae)[2];
            const Fe = /* @__PURE__ */ q(() => e(Te)[De()] !== e(Ke)[De()]);
            var Oe = ky();
            let ct;
            var vt = f(Oe), kt = f(vt), pt = h(vt, 2), J = h(pt, 2), be = h(J, 2);
            Je(be, it, () => e(Fe), () => () => m({
              [e(Qe)]: { ...e(Te), [De()]: e(Ke)[De()] }
            })), N(() => {
              ct = Ye(Oe, 1, "row svelte-1hh0fwb", null, ct, { moved: e(Fe) }), L(kt, it()), ve(pt, "max", bt()), ve(pt, "step", bt() === 1 ? 0.01 : 1), ve(pt, "aria-label", `${e(d) ?? ""} ${s[e(Ne).dark].title ?? ""} ${it() ?? ""}`), vr(pt, e(Te)[De()]), ve(J, "max", bt()), ve(J, "step", bt() === 1 ? 0.01 : 1), ve(J, "aria-label", `${e(d) ?? ""} ${s[e(Ne).dark].title ?? ""} ${it() ?? ""} value`), vr(J, e(Te)[De()]);
            }), X("input", pt, (Be) => m({
              [e(Qe)]: {
                ...e(Te),
                [De()]: Number(Be.currentTarget.value)
              }
            })), X("input", J, (Be) => m({
              [e(Qe)]: {
                ...e(Te),
                [De()]: Number(Be.currentTarget.value)
              }
            })), b(le, Oe);
          });
          var nt = h(qe, 2);
          let wt;
          var Et = f(nt);
          N(
            (le, ne) => {
              L(Ie, `${s[e(Ne).dark].title ?? ""} `), L(pe, e(d)), L(Re, s[e(Ne).dark].note), wt = Jt(nt, "", wt, le), L(Et, ne);
            },
            [
              () => ({ background: k(e(Te)) }),
              () => k(e(Te))
            ]
          ), b(He, lt);
        });
        var W = h(de, 2), Y = h(f(W), 4);
        let tt;
        var te = f(Y), Q = f(te), ye = h(te, 2);
        Je(ye, () => "Blur at the edge", () => e(i).blurEdge !== ts.blurEdge, () => () => S("blurEdge"));
        var xe = h(W, 2), ue = h(f(xe), 4);
        xt(ue, 21, () => l, Fa, (He, Ne) => {
          var Qe = /* @__PURE__ */ q(() => cs(e(Ne), 2));
          let Te = () => e(Qe)[0], Ke = () => e(Qe)[1];
          var lt = My(), _t = f(lt), Ie = f(_t), Ze = h(_t);
          N(() => {
            L(Ie, Te()), L(Ze, ` — ${Ke() ?? ""}`);
          }), b(He, lt);
        });
        var he = h(xe, 2), ke = h(f(he), 4), Ve = f(ke), Z = h(Ve, 2), me = h(Z, 2), ce = f(me), ge = h(ke, 2);
        N(() => {
          L(ie, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), L(ee, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), tt = Ye(Y, 1, "row toggle svelte-1hh0fwb", null, tt, { moved: e(i).blurEdge !== ts.blurEdge }), nv(Q, e(i).blurEdge), L(ce, e(u) ? "Copied" : "Copy"), vr(ge, e(_));
        }), X("click", $, T), X("change", Q, (He) => m({ blurEdge: He.currentTarget.checked })), X("click", Ve, () => x(pr)), X("click", Z, () => x(ts)), X("click", me, R);
      }
      b(H, G);
    };
    K(M, (H) => {
      e(c) && H(D);
    });
  }
  N(() => {
    A = Ye(C, 1, "tuner svelte-1hh0fwb", null, A, { folded: !e(c) }), ve(j, "title", e(c) ? "Fold away" : "Open"), L(I, e(c) ? "–" : "+");
  }), md("innerWidth", (H) => g(p, H, !0)), X("click", j, () => g(c, !e(c))), b(n, C), Ft();
}
Bt(["click", "input", "change"]);
function Ul(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
function Ry(n, t) {
  const a = n.filter((o) => t.person?.includes(String(o.id))), r = [...a, ...n.filter((o) => !a.includes(o))], s = r.length === 1 || a.length === 1 ? r[0] : null;
  return { all: r, one: s, theirs: t.person?.length === 1 && Number(t.person[0]) > 0 };
}
function Py(n, t) {
  const a = n.person ?? [], r = a.filter((s) => t.includes(s));
  return r.length === a.length ? null : r;
}
var zy = /* @__PURE__ */ E('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), Oy = /* @__PURE__ */ E('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), Cy = /* @__PURE__ */ E('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), Ly = /* @__PURE__ */ E('<button><span class="n svelte-1n46o8q"> </span> </button>'), Ny = /* @__PURE__ */ E("<h2> </h2>"), Iy = /* @__PURE__ */ E('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Dy = /* @__PURE__ */ E('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), jy = /* @__PURE__ */ E('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Fy = /* @__PURE__ */ E('<div class="tablehead svelte-1n46o8q"><!></div>'), By = /* @__PURE__ */ E('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Hy = /* @__PURE__ */ E("<!> <!> <!>", 1), qy = /* @__PURE__ */ E('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Uy = /* @__PURE__ */ E('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), Wy = /* @__PURE__ */ E(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Yy = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Ky = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Gy = /* @__PURE__ */ E('<div class="empty svelte-1n46o8q"><!></div>'), Xy = /* @__PURE__ */ E('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Vy = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Jy = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Zy = /* @__PURE__ */ E('<button class="svelte-1n46o8q">Add photos</button>'), Qy = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), $y = /* @__PURE__ */ E('<div class="nothing svelte-1n46o8q"><!></div>'), e2 = /* @__PURE__ */ E('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function t2(n, t) {
  jt(t, !0);
  const a = location.pathname === "/tune", r = new Qg("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ q(() => r.current ? O0 : jm);
  let o = /* @__PURE__ */ V("grid"), l = /* @__PURE__ */ V(0), i = /* @__PURE__ */ V(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ V(qt([])), u = /* @__PURE__ */ V(null), d = /* @__PURE__ */ V(null), p = /* @__PURE__ */ V(qt(/* @__PURE__ */ new Set())), v = /* @__PURE__ */ V(null), w = /* @__PURE__ */ V(null), k = /* @__PURE__ */ V(null), _ = /* @__PURE__ */ V(null), m = /* @__PURE__ */ V(null), x = /* @__PURE__ */ V(!1), S = /* @__PURE__ */ V(!1), T = /* @__PURE__ */ V(!1), R = /* @__PURE__ */ V(!1), C = /* @__PURE__ */ V(qt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), A = /* @__PURE__ */ V(null), z = /* @__PURE__ */ V(null), j = /* @__PURE__ */ V(null), I = /* @__PURE__ */ V(0);
  function M() {
    const O = new URLSearchParams(location.search).get("person");
    return !O || !/^[1-9][0-9]*$/.test(O) ? {} : (history.replaceState(null, "", location.pathname), { person: [O] });
  }
  let D = /* @__PURE__ */ V(null), H = /* @__PURE__ */ V(qt(M())), G = /* @__PURE__ */ V("newest");
  const B = /* @__PURE__ */ q(() => e(G) === "newest" || e(G) === "oldest");
  let ae = /* @__PURE__ */ V(qt(
    b1()
    // how much each style counts in Best photos, remembered too
  ));
  const ie = /* @__PURE__ */ q(() => e(D)?.mix?.sorts.includes(e(G)) ? e(D).mix.groups : null);
  let $ = /* @__PURE__ */ V(qt(
    yp()
    // "above" their days, "beside" them, or "off"
  )), ee = /* @__PURE__ */ V(qt(Kb())), de = /* @__PURE__ */ V(qt(
    lm()
    // how large the photographs are drawn, remembered too
  )), W = /* @__PURE__ */ V(null), Y = /* @__PURE__ */ V(null), te = /* @__PURE__ */ V(null), Q = /* @__PURE__ */ V(null), ye = /* @__PURE__ */ V(qt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const xe = /* @__PURE__ */ q(() => e(te) ? e(Q) : e(Y)), ue = /* @__PURE__ */ q(() => e(te) ? e(ye) : e(C)), he = /* @__PURE__ */ q(() => e(o) === "grid" && !e(te) && e(C).total === null ? e(z) : null);
  let ke = /* @__PURE__ */ V(null), Ve = /* @__PURE__ */ V(!1), Z = /* @__PURE__ */ V(qt([])), me = /* @__PURE__ */ V(null), ce = null;
  const ge = /* @__PURE__ */ q(() => Ac[e(l)]), Je = /* @__PURE__ */ q(() => e(ge).table !== !1), tt = /* @__PURE__ */ q(() => e(Je) || e(ge).tree === !0), He = /* @__PURE__ */ q(() => e(ge).sheet !== !1 && (e(d) !== null || !e(tt))), Ne = /* @__PURE__ */ q(() => ({
    sort: e(G),
    ...e(ie) && { mix: Oc(zc(e(ae), e(ie))) },
    ...Object.fromEntries(Object.entries(e(H)).filter(([, O]) => O.length > 0))
  })), Qe = /* @__PURE__ */ q(() => ({ ...e(Ne), ...ql(e(ee)) })), Te = /* @__PURE__ */ q(() => e(H).kind?.length ? { kind: e(H).kind } : {}), Ke = /* @__PURE__ */ q(() => ({ sort: "oldest", day: e(te)?.day, ...e(Te) })), lt = /* @__PURE__ */ q(() => ({ ...e(Ke), ...ql(e(ee)) })), _t = /* @__PURE__ */ q(() => e(ee).on ? "deck" : "plain"), Ie = /* @__PURE__ */ q(() => e(Z).map((O) => O.key)), Ze = /* @__PURE__ */ q(() => S_(e(Z))), pe = /* @__PURE__ */ q(() => cf(e(ee)));
  zt(() => {
    e(pe), wn(() => {
      g(Z, [], !0), e(
        j
        // it would bring back stacks that are gone
      )?.undo && g(j, null);
    });
  }), zt(() => {
    e(Qe), wn(() => {
      g(me, null);
    });
  });
  const _e = (O) => e(o) === "grid" ? `grid:${JSON.stringify(O)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Re = /* @__PURE__ */ q(() => _e(e(Ne))), qe = /* @__PURE__ */ q(() => _e(e(Qe))), nt = /* @__PURE__ */ q(() => e(ge).rule === !1 || e(p).size === 0 ? [] : e(c).filter((O) => e(p).has(O.key)).map((O) => e(ge).toRule(O, e(i))).filter((O) => O && Cd(e(w)?.rules ?? [], O) !== "exclude")), wt = /* @__PURE__ */ q(() => (e(w)?.rules ?? []).filter((O) => O.decision === "exclude" && O.term?.column === "dir_under").map((O) => String(O.term.value).replace(/[\\/]+$/, "").toLowerCase())), Et = Wv();
  function le(O, fe = null) {
    const { text: Pe, again: dt, soon: Nt } = Z0(O, mn);
    if (mn && fe && dt && e(o) === "grid" && !e(te) && e(C).total === null) {
      const nn = String(O).includes("/api/") ? "Your photos did not load" : Pe;
      g(
        z,
        {
          text: nn,
          soon: Nt,
          retries: new Set(e(z)?.retries).add(fe)
        },
        !0
      );
      return;
    }
    const ln = new Set(e(A)?.retries);
    fe && dt && ln.add(fe), g(A, { text: Pe, retries: ln }, !0);
  }
  function ne() {
    const { retries: O } = e(A);
    g(A, null);
    for (const fe of O) fe();
  }
  function Ae() {
    for (const O of e(z).retries) O();
  }
  zt(() => {
    if (!e(he)?.soon) return;
    const O = setInterval(() => document.hidden || Ae(), 2e4);
    return () => clearInterval(O);
  });
  async function De(O, fe = null) {
    try {
      return e(A)?.retries.size || g(A, null), await O();
    } catch (Pe) {
      return le(Pe, fe), null;
    }
  }
  function it(O, { undo: fe = null } = {}) {
    g(j, { text: O, undo: fe }, !0);
  }
  const bt = () => e(xe)?.refresh();
  async function Fe(O) {
    const fe = await O;
    return e(A)?.retries.has(bt) && g(A, null), fe;
  }
  function Oe({ error: O, ...fe }) {
    return O && le(O, bt), fe;
  }
  const ct = Sd(
    () => {
      g(S, !0), De(async () => {
        const O = e(d), fe = O?.at === "end" || O?.at === void 0 ? void 0 : 0, { stale: Pe, value: dt } = await Et(() => Yt.counts(O, fe));
        Pe || (g(w, dt, !0), g(k, O, !0));
      }).finally(() => {
        g(S, !1);
      });
    },
    220
  );
  async function vt() {
    g(_, "loading");
    const O = await De(() => Yt.files());
    g(_, O, !0), g(x, !1), g(m, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function kt(O = !1) {
    if (e(o) !== "triage" || !e(Je)) {
      g(c, [], !0);
      return;
    }
    g(R, !0);
    const fe = e(ge).name === "source_folder" && e(i) ? { root: e(i) } : {};
    O && (fe.live = "1");
    const Pe = await De(() => Yt.screen(e(ge).name, fe));
    g(c, Pe?.rows ?? [], !0), g(R, !1);
  }
  let pt = !1;
  zt(() => {
    e(l), e(o), wn(() => {
      g(u, null), g(d, null), g(i, null), gt(), e(o) === "triage" && (kt(), ct.now(), pt || (pt = !0, vt()));
    });
  }), zt(() => {
    e(i), wn(() => {
      e(o) === "triage" && (gt(), kt());
    });
  });
  async function J() {
    await De(
      async () => {
        g(D, await Yt.facets(), !0);
      },
      J
    );
  }
  bn(J), zt(() => {
    if (!e(D)) return;
    const O = e(D).stacking?.levels ?? [];
    wn(() => {
      const fe = Gb(e(ee), O);
      fe !== e(ee) && g(ee, gu(fe), !0);
    });
  });
  function be(O, fe) {
    g(H, { ...e(H), [O]: fe }, !0);
  }
  function Be(O) {
    if (e(ge).sheet !== !1) {
      if (e(ge).drill && !e(i)) {
        g(u, O.key, !0), g(
          d,
          {
            ...e(ge).toRule(O, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), g(i, O.key, !0), ct();
        return;
      }
      g(u, O.key, !0), g(
        d,
        {
          ...e(ge).toRule(O, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ct();
    }
  }
  function et(O, fe, Pe) {
    const dt = new Set(e(p)), Nt = !dt.has(O.key), ln = Pe && e(v) !== null ? e(c).findIndex((on) => on.key === e(v)) : -1, [nn, an] = ln < 0 ? [fe, fe] : ln < fe ? [ln, fe] : [fe, ln];
    for (let on = nn; on <= an; on++)
      Nt ? dt.add(e(c)[on].key) : dt.delete(e(c)[on].key);
    g(p, dt, !0), g(v, O.key, !0);
  }
  function gt() {
    g(p, /* @__PURE__ */ new Set(), !0), g(v, null);
  }
  function mt(O) {
    g(d, O, !0), g(
      u,
      null
      // it no longer corresponds to a row
    ), ct();
  }
  function ut(O = !1) {
    g(d, null), g(u, null), O && g(i, null), ct.now();
  }
  async function At() {
    g(
      x,
      !0
      // the distinct-content number now says so on its face
    ), Mi(I), await kt(), ct.now();
  }
  async function Ce() {
    if (!e(d)) return;
    g(T, !0);
    const O = e(d).at === "end" ? void 0 : 0, fe = await De(() => Yt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(ge).id} ${e(ge).title}`
      },
      O
    ));
    g(T, !1), fe && (g(d, null), g(u, null), await At());
  }
  async function ht() {
    const O = e(nt);
    if (!O.length) {
      gt();
      return;
    }
    g(T, !0);
    for (const fe of O)
      if (!await De(() => Yt.addRule({
        column: fe.column,
        op: fe.op,
        value: fe.value,
        decision: "exclude",
        note: `screen ${e(ge).id} ${e(ge).title}`
      }))) break;
    g(T, !1), gt(), g(d, null), g(u, null), await At();
  }
  async function It(O) {
    if (!O || Hi(e(wt), O)) return;
    g(T, !0);
    const fe = await De(() => Yt.addRule({
      column: "dir_under",
      op: "=",
      value: O,
      decision: "exclude",
      note: `screen ${e(ge).id} ${e(ge).title}`
    }));
    g(T, !1), fe && await At();
  }
  const Pt = (O) => It(Od(O.p ?? "")), yt = (O) => It(O.key);
  async function Xt(O) {
    g(T, !0), await De(() => Yt.deleteRule(O.id)), g(T, !1), await At();
  }
  async function Se(O, fe) {
    g(T, !0), await De(() => Yt.moveRule(O.id, fe)), g(T, !1), await At();
  }
  async function Ee() {
    await De(async () => {
      g(D, await Yt.facets(), !0);
    });
  }
  async function Le(O, fe) {
    const Pe = await De(() => Yt.override(O.s, fe));
    return Pe ? (g(x, !0), ct(), Pe.decision) : O.o ?? null;
  }
  let Ge = /* @__PURE__ */ V(null);
  const $e = 15e3;
  let rt = !1;
  const ot = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Ht = mn && G0() && (ot || navigator.serviceWorker.controller) ? X0({
    onState: (O) => g(Ge, O, !0),
    onSaid: Tt,
    views: Ut
  }) : null;
  function Ut() {
    const O = ql(e(ee)), fe = (Pe) => ({
      sort: Pe,
      ...e(D)?.mix?.sorts.includes(Pe) && { mix: Oc(zc(e(ae), e(D).mix.groups)) }
    });
    return [
      () => ri("/api/facets"),
      ...[
        { ...fe("newest"), ...O },
        { ...fe("oldest"), ...O },
        { ...fe("best"), ...O },
        ...e(ee).on ? [fe("newest")] : []
      ].map((Pe) => (dt) => ri("/api/photos", vn(Pe, dt)))
    ];
  }
  function Tt({ signedOut: O, released: fe, changed: Pe }) {
    O ? location.replace("/login") : fe && performance.now() < $e && !e(W) && !e(ke) && !e(Ve) && !e(te) && !window.scrollY ? location.reload() : Pe && (rt = !0, Ot());
  }
  async function Ot() {
    !rt || e(W) || (rt = !1, e(te) && e(Y)?.refresh(), e(xe)?.refresh(), g(D, await Yt.facets().catch(() => null) ?? e(D), !0));
  }
  zt(() => {
    e(W) || wn(Ot);
  });
  let Mt = !1;
  zt(() => {
    Mt || !Ht || !e(D) || e(C).total === null || (Mt = !0, Ht.start(ot).catch(() => {
    }));
  });
  async function Rt() {
    const O = !!Ht?.halt();
    await De(() => Yt.signOut(O)) === null && Ht?.resume();
  }
  const vn = (O, fe) => ({ limit: fe ? 1e3 : 200, ...O, ...fe || {} });
  async function zn(O) {
    if (e(o) !== "grid") return Yt.page(e(d), O);
    const fe = e(qe), Pe = await Fe(Yt.photos(vn(e(Qe), O)));
    return e(Z).length && fe === e(qe) && g(Z, x_(e(Z), Pe.photos.map(ys)), !0), Pe;
  }
  const kn = (O) => O.m ?? [{ id: O.id, s: O.s, w: O.w, h: O.h }];
  function Nn(O, fe, Pe, dt = !1) {
    if (e(o) === "grid") {
      if (e(Ve) && !e(te)) {
        if (dt && e(me) !== null) {
          const Nt = e(Y)?.itemsBetween(e(me), Pe) ?? [];
          g(Z, Dl(e(Z), Nt.map(ys), !Wt(O)), !0);
        } else
          g(Z, Kc(e(Z), ys(O)), !0);
        g(me, Pe, !0);
        return;
      }
      hn(O, fe, Pe);
      return;
    }
    De(() => Yt.revealOrigin(O.id));
  }
  function hn(O, fe, Pe) {
    g(
      W,
      {
        name: O.k ?? null,
        frames: kn(O),
        cover: O.id,
        origin: fe && Fb(fe),
        prints: fe ? Bb(fe) : /* @__PURE__ */ new Map(),
        at: Pe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Wt = (O) => e(Z).some((fe) => fe.key === sl(O));
  function cn(O, fe) {
    ce = {
      from: e(Z),
      adding: O === null || !Wt(O)
    }, fe !== null && g(me, fe, !0);
  }
  function Sa(O) {
    g(Z, Dl(ce.from, O.map(ys), ce.adding), !0);
  }
  function un() {
    ce = null;
  }
  function $t() {
    g(Z, [], !0), g(me, null);
  }
  function en() {
    const O = e(Z);
    $t(), !(O.length < 2) && it("Selection cleared", {
      undo: () => {
        g(Ve, !0), g(Z, O, !0);
      }
    });
  }
  function aa(O, fe) {
    g(Ve, !0), g(Z, Kc(e(Z), ys(O)), !0), g(me, fe, !0);
  }
  async function ra(O, fe = !1) {
    const Pe = e(qe), { from: dt, items: Nt } = await e(Y)?.dayAround(O) ?? { from: O, items: [] };
    !Nt.length || Pe !== e(qe) || (g(Ve, !0), g(Z, Dl(e(Z), Nt.map(ys), fe || !Nt.every(Wt)), !0), g(me, dt, !0));
  }
  function yn(O, fe) {
    e(Ve) ? ra(fe) : O && St({ day: O }, fe);
  }
  const ua = /* @__PURE__ */ q(() => e(W) !== null && Ul(e(W).at, -1, e(ue).count, e(ue).exhausted) !== null), ar = /* @__PURE__ */ q(() => e(W) !== null && Ul(e(W).at, 1, e(ue).count, e(ue).exhausted) !== null), Xn = 120;
  let je = !1, wa = 0;
  async function jr(O, fe = !1) {
    const Pe = performance.now();
    if (!e(W) || je || fe && Pe - wa < Xn) return;
    const dt = Ul(e(W).at, O, e(ue).count, e(ue).exhausted);
    if (dt !== null) {
      wa = Pe, je = !0;
      try {
        const Nt = await e(xe)?.walkTo(dt);
        if (!Nt || !e(W)) return;
        hn(Nt.item, Nt.tile, dt), e(W).still = !0;
      } finally {
        je = !1;
      }
    }
  }
  zt(() => {
    const O = e(W)?.at;
    if (O === void 0 || mn && !e(W).still) return;
    const fe = setTimeout(
      () => {
        for (const Pe of [O + 1, O - 1]) {
          const dt = Pe >= 0 && Pe < e(ue).count ? e(xe)?.tileAt(Pe)?.item : null;
          dt && !(mn && dt.m) && (new Image().src = Qo(dt.s));
        }
      },
      200
    );
    return () => clearTimeout(fe);
  });
  async function Fr() {
    const O = e(W)?.at ?? null;
    g(W, null), await Nr(), O !== null && e(xe)?.focusTile(O);
  }
  function kr(O) {
    De(() => Yt.revealPhoto(O.id));
  }
  let da = /* @__PURE__ */ V(!1);
  const Br = (O) => Sr(() => Yt.fixStack(O));
  async function Sr(O) {
    if (e(da)) return !1;
    g(da, !0);
    try {
      return await De(async () => (await O(), !0)) ? (e(
        te
        // hidden, so it waits until it is shown
      ) && e(Y)?.refresh(), await e(xe)?.refresh(), !0) : !1;
    } finally {
      g(da, !1);
    }
  }
  async function rr(O, fe) {
    const { frames: Pe, cover: dt, taken: Nt } = e(W), ln = O === "cover" ? vw(Pe, fe) : O === "remove" ? pw(fe) : gw(Pe, Nt);
    if (!await Br(ln)) return;
    it(O === "reset" && Pe.length === 1 ? "Put back in its stack" : Hr[O]);
    const nn = O === "remove" ? Pe.filter((on) => on.id !== fe.id) : Pe, an = O === "cover" ? fe : nn.find((on) => on.id === dt) ?? nn[0];
    await ms(an) && (e(W).taken = O === "remove" ? [...Nt, fe.s] : O === "reset" ? [] : Nt);
  }
  async function ms(O) {
    if (!e(W)) return !1;
    const fe = O ? await e(xe)?.indexOf(O.id) ?? -1 : -1;
    if (!e(W)) return !1;
    if (fe < 0)
      return g(W, null), !1;
    const { item: Pe, tile: dt } = e(xe).tileAt(fe);
    return hn(Pe, dt, fe), e(W).still = !0, !0;
  }
  const Hr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, qr = "out", sr = /* @__PURE__ */ q(() => e(H).kind?.includes(qr) ?? !1);
  async function Ur(O, fe) {
    if (!await Sr(() => Yt.takeOut(O, fe))) return !1;
    it(`${ft(O.length)} ${O.length === 1 ? "photo" : "photos"} ${fe ? "taken out" : "put back"}`, { undo: () => Ur(O, !fe) }), await J();
    const Pe = e(D)?.dimensions.find((dt) => dt.name === "kind")?.options ?? [];
    return e(sr) && !Pe.some((dt) => dt.value === qr) && be("kind", []), !0;
  }
  async function Ks() {
    await Ur(e(Z).flatMap((O) => O.shas), !e(sr)) && $t();
  }
  async function Wr(O) {
    const { frames: fe, cover: Pe } = e(W);
    if (!await Ur([O.s], !e(sr))) return;
    const dt = fe.filter((Nt) => Nt.id !== O.id);
    await ms(dt.find((Nt) => Nt.id === Pe) ?? dt[0]);
  }
  let Wa = /* @__PURE__ */ V([]), Ma = !1;
  const Yr = /* @__PURE__ */ q(() => Ry(e(Z).length ? e(Wa) : [], e(H)));
  zt(() => {
    e(Z), (!mn || ls) && wn(fa);
  });
  async function fa() {
    if (Ma) return;
    Ma = !0;
    let O = null;
    try {
      for (; O !== e(Z); )
        O = e(Z), g(Wa, O.length ? (await Yt.whoIn(O.flatMap((fe) => fe.shas))).people : []);
    } catch {
      g(Wa, []);
    } finally {
      Ma = !1;
    }
  }
  async function Mr({ id: O, name: fe }) {
    const Pe = e(Z).flatMap((nn) => nn.shas);
    let dt;
    if (!await Sr(async () => dt = await Yt.notIn(O, Pe))) return;
    $t(), it(`${fe} taken off ${ft(dt.photos)} ${dt.photos === 1 ? "photo" : "photos"}`, { undo: () => Kr(O, fe, Pe, dt) }), await J();
    const Nt = e(D)?.dimensions.find((nn) => nn.name === "person")?.options ?? [], ln = Py(e(H), Nt.map((nn) => nn.value));
    ln && be("person", ln);
  }
  async function Kr(O, fe, Pe, dt) {
    await Sr(() => Yt.undoNotIn(dt.undo)) && (it(`${fe} put back`), await De(async () => {
      let Nt = !1;
      for (; ; ) {
        const { people: ln, matching: nn } = await Yt.whoIn(Pe);
        if (!nn || ln.find((an) => an.id === O)?.photos >= dt.photos) break;
        Nt = !0, await new Promise((an) => setTimeout(an, 1e3));
      }
      Nt && await e(xe)?.refresh();
    }), await J());
  }
  async function Gr() {
    const [O] = e(Z)[0].ids, { photos: fe } = e(Ze);
    if (!await Br(hw(e(Z)))) return;
    $t(), it(`Stacked ${ft(fe)} photos`);
    const Pe = await e(Y)?.indexOf(O) ?? -1;
    Pe >= 0 && e(Y).flash(Pe);
  }
  function tn(O, fe, Pe, dt, Nt) {
    g(ke, { item: O, tile: fe, at: Pe, x: dt, y: Nt }, !0);
  }
  function Ia() {
    const O = e(ke)?.at ?? null;
    g(ke, null), O !== null && e(xe)?.focusTile(O);
  }
  function Qn({ item: O, tile: fe, at: Pe }) {
    return [
      {
        label: O.m?.length > 1 ? "Open stack" : "Open",
        run: () => hn(O, fe, Pe)
      },
      ...e(te) ? [] : [
        {
          label: "Same day",
          run: () => St({ photo: O.id }, Pe)
        }
      ],
      ...mn ? [] : [{ label: "Show in folder", run: () => kr(O) }],
      ...e(te) ? [] : [
        {
          label: Wt(O) ? "Deselect" : "Select",
          run: () => aa(O, Pe)
        }
      ],
      ...e(Ve) && !e(te) && e(B) && e($) !== "off" ? [{ label: "Select whole day", run: () => ra(Pe, !0) }] : []
    ];
  }
  const Ya = (O) => Yt.day({ photo: O, ...e(Te) }).catch(() => null), re = (O) => location.pathname + (O ? `?day=${O}` : "");
  async function ze(O, fe) {
    const Pe = await De(() => Yt.day({ ...O, ...e(Te) }), fe);
    return Pe && !Pe.day && it("That photo has no date, so it is not in any day"), Pe?.day ? Pe : null;
  }
  let Ue = null;
  async function St(O, fe) {
    const Pe = await ze(O, () => St(O, fe));
    if (!Pe || e(te)) return;
    const dt = O.photo ?? null;
    g(W, null), Ue = fe, e(
      Y
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: dt, entered: !0 }, "", re(Pe.day)), g(te, { ...Pe, photo: dt }, !0);
  }
  async function Dt(O) {
    const fe = await ze({ day: O }, () => Dt(O));
    !fe || !e(te) || (history.replaceState({ ...history.state, photo: null }, "", re(fe.day)), g(te, { ...fe, photo: null }, !0));
  }
  function Vt() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", re(null)), dn();
  }
  async function dn() {
    g(W, null), g(ke, null), e(te) && (g(te, null), await Nr(), Ue !== null && e(Y)?.flash(Ue), Ue = null);
  }
  async function Fn() {
    const O = new URLSearchParams(location.search).get("day"), fe = O ? await ze({ day: O }, Fn) : null;
    if (!fe) {
      dn();
      return;
    }
    g(W, null), g(ke, null), g(te, { ...fe, photo: history.state?.photo ?? null }, !0);
  }
  bn(Fn), zt(() => {
    const O = e(te)?.photo, fe = e(Q);
    !O || !fe || wn(async () => {
      const Pe = await fe.indexOf(O);
      Pe < 0 || e(te)?.photo !== O || (await fe.walkTo(Pe), fe.flash(Pe));
    });
  });
  const or = (O) => Fe(Yt.photos({ limit: 500, ...e(lt), ...O || {} }));
  async function Xr() {
    const { photos: O } = e(Ze);
    try {
      await navigator.clipboard.writeText(E_(
        {
          stacking: e(ee),
          sort: e(G),
          filters: e(H)
        },
        e(Z)
      )), it(`Copied the ${O === 1 ? "id" : "ids"} of ${ft(O)} ${O === 1 ? "photo" : "photos"}`);
    } catch {
      g(
        A,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function ha(O) {
    O.key !== "Escape" || e(o) !== "grid" || e(W) || e(ke) || document.querySelector(".popover") || (e(te) ? Vt() : e(Z).length ? en() : g(Ve, !1));
  }
  zt(() => {
    document.title = e(te) ? `${mr(e(te).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var pn = e2();
  Ct("popstate", _n, Fn), Ct("keydown", _n, ha, !0);
  var Sn = Xe(pn);
  {
    var Bn = (O) => {
      var fe = Cy(), Pe = f(fe);
      {
        var dt = (nn) => {
          var an = zy();
          b(nn, an);
        }, Nt = (nn) => {
          var an = Oy(), on = Xe(an), $n = f(on), gn = h(on, 2);
          N(() => L($n, e(he).text)), X("click", gn, Ae), b(nn, an);
        };
        K(Pe, (nn) => {
          e(he).soon ? nn(dt) : nn(Nt, -1);
        });
      }
      var ln = h(Pe, 2);
      X("click", ln, Rt), b(O, fe);
    }, lr = (O) => {
      var fe = ta(), Pe = Xe(fe);
      {
        let dt = /* @__PURE__ */ q(() => e(B) ? e($) : null), Nt = /* @__PURE__ */ q(() => !mn && e(ee).on && e(Z).length > 1 ? Gr : null), ln = /* @__PURE__ */ q(() => ls ? Ks : null), nn = /* @__PURE__ */ q(() => mn ? Rt : null), an = /* @__PURE__ */ q(() => ls ? () => location.assign("/people") : null);
        Wh(Pe, () => e(s), (on, $n) => {
          $n(on, {
            get facets() {
              return e(D);
            },
            get filters() {
              return e(H);
            },
            get sort() {
              return e(G);
            },
            get dates() {
              return e(dt);
            },
            get stacking() {
              return e(ee);
            },
            get total() {
              return e(ue).total;
            },
            get tiles() {
              return e(ue).tiles;
            },
            get stacked() {
              return e(ue).stacked;
            },
            get loading() {
              return e(ue).loading;
            },
            get day() {
              return e(te);
            },
            onday: Dt,
            onleaveday: Vt,
            get selecting() {
              return e(Ve);
            },
            get selectedTally() {
              return e(Ze);
            },
            onfilter: be,
            onsort: (gn) => g(G, gn, !0),
            get mixes() {
              return e(ie);
            },
            get mix() {
              return e(ae);
            },
            onmix: (gn) => g(ae, y1(gn), !0),
            ondates: (gn) => g($, xp(gn), !0),
            onstack: (gn) => g(ee, gu(gn), !0),
            get size() {
              return e(de);
            },
            onzoom: (gn) => g(de, im(gn), !0),
            onclear: () => g(H, {}, !0),
            onselecting: (gn) => {
              g(Ve, gn, !0), gn || en();
            },
            oncopy: Xr,
            get onstackthese() {
              return e(Nt);
            },
            get ontakeout() {
              return e(ln);
            },
            get seeingOut() {
              return e(sr);
            },
            get who() {
              return e(Yr);
            },
            onnot: Mr,
            get fixing() {
              return e(da);
            },
            ondeselect: en,
            ontriage: () => g(o, "triage"),
            get onsignout() {
              return e(nn);
            },
            get onpeople() {
              return e(an);
            },
            get keeping() {
              return e(Ge);
            },
            onkeep: (gn) => Ht.keep(gn),
            onlookkeep: () => Ht.look(),
            onallow: () => Ht.allow()
          });
        });
      }
      b(O, fe);
    };
    K(Sn, (O) => {
      e(he) ? O(Bn) : e(o) === "grid" && O(lr, 1);
    });
  }
  var Vr = h(Sn, 2);
  {
    var Gs = (O) => {
      Ay(O, {});
    };
    K(Vr, (O) => {
      a && O(Gs);
    });
  }
  var Er = h(Vr, 2);
  let Ea;
  var y = f(Er);
  {
    var P = (O) => {
      var fe = qy(), Pe = f(fe), dt = h(Pe, 4);
      xt(dt, 21, () => Ac, Fa, (Mn, qn, Ga) => {
        var xn = Ly();
        let va;
        var Da = f(xn), ir = f(Da), Un = h(Da, 1, !0);
        N(() => {
          va = Ye(xn, 1, "nav svelte-1n46o8q", null, va, { on: Ga === e(l) }), ve(xn, "aria-current", Ga === e(l) ? "page" : void 0), L(ir, e(qn).id), L(Un, e(qn).title);
        }), X("click", xn, () => g(l, Ga, !0)), b(Mn, xn);
      });
      var Nt = h(dt, 2);
      {
        var ln = (Mn) => {
          var qn = Ny(), Ga = f(qn);
          N(() => L(Ga, e(ge).picker)), b(Mn, qn);
        };
        K(Nt, (Mn) => {
          e(ge).picker && Mn(ln);
        });
      }
      var nn = h(Nt, 2);
      {
        var an = (Mn) => {
          var qn = Hy(), Ga = Xe(qn);
          {
            var xn = (Un) => {
              var sa = Fy(), oa = f(sa);
              {
                var ja = (Va) => {
                  var Ja = Iy(), la = Xe(Ja), Za = /* @__PURE__ */ q(() => ut.bind(null, !0)), Js = h(la, 2), Zs = f(Js);
                  N(() => L(Zs, `in ${e(i) ?? ""}`)), X("click", la, function(...Qs) {
                    e(Za)?.apply(this, Qs);
                  }), b(Va, Ja);
                }, Xa = (Va) => {
                  var Ja = jy(), la = Xe(Ja), Za = f(la), Js = h(la, 2);
                  {
                    var Zs = (Qs) => {
                      var gf = Dy();
                      b(Qs, gf);
                    };
                    K(Js, (Qs) => {
                      e(c)[0]?.scope === "whole inventory" && Qs(Zs);
                    });
                  }
                  N(() => L(Za, e(ge).relive)), X("click", la, () => kt(!0)), b(Va, Ja);
                };
                K(oa, (Va) => {
                  e(ge).drill && e(i) ? Va(ja) : Va(Xa, -1);
                });
              }
              b(Un, sa);
            };
            K(Ga, (Un) => {
              (e(ge).drill && e(i) || e(ge).relive) && Un(xn);
            });
          }
          var va = h(Ga, 2);
          {
            var Da = (Un) => {
              var sa = By();
              b(Un, sa);
            };
            K(va, (Un) => {
              e(R) && Un(Da);
            });
          }
          var ir = h(va, 2);
          {
            let Un = /* @__PURE__ */ q(() => e(w)?.rules ?? []);
            ay(ir, {
              get rows() {
                return e(c);
              },
              get screen() {
                return e(ge);
              },
              get root() {
                return e(i);
              },
              get checked() {
                return e(p);
              },
              get rules() {
                return e(Un);
              },
              get picked() {
                return e(u);
              },
              onpick: Be,
              oncheck: et
            });
          }
          b(Mn, qn);
        };
        K(nn, (Mn) => {
          e(Je) && Mn(an);
        });
      }
      var on = h(nn, 2);
      {
        var $n = (Mn) => {
          _y(Mn, {
            get root() {
              return Bs;
            },
            get version() {
              return e(I);
            },
            get excludedDirs() {
              return e(wt);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(T);
            },
            onload: (qn) => De(() => Yt.tree(qn)),
            onpick: Be,
            onexclude: yt
          });
        };
        K(on, (Mn) => {
          e(ge).tree && Mn($n);
        });
      }
      var gn = h(on, 2);
      {
        let Mn = /* @__PURE__ */ q(() => e(w)?.rules ?? []), qn = /* @__PURE__ */ q(() => e(w)?.unmatched ?? null);
        y_(gn, {
          get rules() {
            return e(Mn);
          },
          get unmatched() {
            return e(qn);
          },
          get busy() {
            return e(T);
          },
          ondelete: Xt,
          onmove: Se
        });
      }
      var Ka = h(gn, 2);
      f_(Ka, { oncomplete: Ee }), X("click", Pe, () => g(o, "grid")), b(O, fe);
    };
    K(y, (O) => {
      e(o) === "triage" && O(P);
    });
  }
  var F = h(y, 2), U = f(F);
  {
    var oe = (O) => {
      var fe = Xy(), Pe = Xe(fe), dt = f(Pe), Nt = h(Pe, 2), ln = f(Nt), nn = h(Nt, 2);
      a1(nn, {
        get counts() {
          return e(w);
        },
        get files() {
          return e(_);
        },
        get filesAt() {
          return e(m);
        },
        get stale() {
          return e(x);
        },
        get busy() {
          return e(S);
        },
        onfiles: vt
      });
      var an = h(nn, 2);
      {
        var on = (xn) => {
          t_(xn, {});
        };
        K(an, (xn) => {
          e(ge).name === "dimensions" && xn(on);
        });
      }
      var $n = h(an, 2);
      {
        var gn = (xn) => {
          var va = Uy(), Da = f(va), ir = f(Da), Un = h(Da, 2), sa = f(Un);
          {
            var oa = (la) => {
              var Za = fn("Already excluded.");
              b(la, Za);
            }, ja = (la) => {
              var Za = fn();
              N(
                (Js, Zs) => L(Za, `Saves ${Js ?? ""} exclude ${e(nt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Zs ?? ""}`),
                [
                  () => ft(e(nt).length),
                  () => e(nt).length < e(p).size ? ` ${ft(e(p).size - e(nt).length)} already excluded.` : ""
                ]
              ), b(la, Za);
            };
            K(sa, (la) => {
              e(nt).length ? la(ja, -1) : la(oa);
            });
          }
          var Xa = h(Un, 2), Va = f(Xa), Ja = h(Xa, 2);
          N(
            (la, Za) => {
              L(ir, `${la ?? ""} ticked`), Xa.disabled = e(T) || !e(nt).length, L(Va, Za), Ja.disabled = e(T);
            },
            [
              () => ft(e(p).size),
              () => e(T) ? "Saving…" : `Exclude ${ft(e(nt).length)}`
            ]
          ), X("click", Xa, ht), X("click", Ja, gt), b(xn, va);
        };
        K($n, (xn) => {
          e(p).size && xn(gn);
        });
      }
      var Ka = h($n, 2);
      {
        let xn = /* @__PURE__ */ q(() => e(k) === e(d) ? e(w) : null);
        g_(Ka, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(ge);
          },
          get saving() {
            return e(T);
          },
          get counts() {
            return e(xn);
          },
          get busy() {
            return e(S);
          },
          onedit: mt,
          onconfirm: Ce,
          onclear: ut
        });
      }
      var Mn = h(Ka, 2);
      {
        var qn = (xn) => {
          var va = Wy(), Da = f(va), ir = f(Da);
          {
            var Un = (oa) => {
              var ja = fn("No kept files match.");
              b(oa, ja);
            }, sa = (oa) => {
              var ja = fn();
              N((Xa) => L(ja, `${Xa ?? ""} files${e(C).loading ? " · loading…" : ""}`), [() => ft(e(C).total ?? e(C).count)]), b(oa, ja);
            };
            K(ir, (oa) => {
              e(C).exhausted && !e(C).count ? oa(Un) : oa(sa, -1);
            });
          }
          b(xn, va);
        }, Ga = (xn) => {
          var va = Gy(), Da = f(va);
          {
            var ir = (sa) => {
              var oa = Yy();
              b(sa, oa);
            }, Un = (sa) => {
              var oa = Ky(), ja = Xe(oa), Xa = f(ja), Va = h(ja, 2), Ja = f(Va);
              N(() => {
                L(Xa, `${e(ge).prompt ?? ""} on the left`), L(Ja, `Its files appear here${e(ge).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), b(sa, oa);
            };
            K(Da, (sa) => {
              e(ge).sheet === !1 ? sa(ir) : sa(Un, -1);
            });
          }
          b(xn, va);
        };
        K(Mn, (xn) => {
          e(He) ? xn(qn) : xn(Ga, -1);
        });
      }
      N(() => {
        L(dt, e(ge).title), L(ln, e(ge).blurb);
      }), b(O, fe);
    };
    K(U, (O) => {
      e(o) === "triage" && O(oe);
    });
  }
  var we = h(U, 2);
  {
    var Me = (O) => {
      var fe = ta(), Pe = Xe(fe);
      go(Pe, () => e(o), (dt) => {
        {
          let Nt = /* @__PURE__ */ q(() => e(o) === "grid" ? e(pe) : ""), ln = /* @__PURE__ */ q(() => e(o) === "grid" ? null : e(w)?.page_paths ?? null), nn = /* @__PURE__ */ q(() => e(o) === "triage"), an = /* @__PURE__ */ q(() => e(o) === "grid" && e(Ve)), on = /* @__PURE__ */ q(() => e(o) === "grid" ? e(_t) : "plain"), $n = /* @__PURE__ */ q(() => e(o) === "grid" ? e(de) : void 0), gn = /* @__PURE__ */ q(() => !e(te)), Ka = /* @__PURE__ */ q(() => e(o) === "grid" && e(B) ? e(G) : null), Mn = /* @__PURE__ */ q(() => e(o) === "grid" ? tn : null);
          Gn(
            vu(dt, {
              get key() {
                return e(Re);
              },
              get grouped() {
                return e(Nt);
              },
              fetchPage: zn,
              get total() {
                return e(ln);
              },
              get triage() {
                return e(nn);
              },
              get excludedDirs() {
                return e(wt);
              },
              get selecting() {
                return e(an);
              },
              get selectedKeys() {
                return e(Ie);
              },
              get look() {
                return e(on);
              },
              get tall() {
                return e($n);
              },
              get active() {
                return e(gn);
              },
              get dated() {
                return e(Ka);
              },
              get dates() {
                return e($);
              },
              onDay: yn,
              get onMenu() {
                return e(Mn);
              },
              onActivate: Nn,
              onOverride: Le,
              onExcludeFolder: Pt,
              onSweepStart: cn,
              onSweepMove: Sa,
              onSweepEnd: un,
              onState: (qn) => g(C, { ...e(C), ...Oe(qn) }, !0)
            }),
            (qn) => g(Y, qn, !0),
            () => e(Y)
          );
        }
      }), b(O, fe);
    };
    K(we, (O) => {
      (e(He) || e(o) === "grid") && O(Me);
    });
  }
  var We = h(we, 2);
  {
    var st = (O) => {
      var fe = $y(), Pe = f(fe);
      {
        var dt = (an) => {
          var on = Vy(), $n = h(Xe(on), 2);
          X("click", $n, Vt), b(an, on);
        }, Nt = (an) => {
          var on = Jy(), $n = h(Xe(on), 2);
          X("click", $n, () => g(H, {}, !0)), b(an, on);
        }, ln = /* @__PURE__ */ q(() => Object.values(e(H)).some((an) => an.length)), nn = (an) => {
          var on = Qy(), $n = h(Xe(on), 2);
          {
            var gn = (Ka) => {
              var Mn = Zy();
              X("click", Mn, () => location.assign("/add")), b(Ka, Mn);
            };
            K($n, (Ka) => {
              mn || Ka(gn);
            });
          }
          b(an, on);
        };
        K(Pe, (an) => {
          e(te) ? an(dt) : e(ln) ? an(Nt, 1) : an(nn, -1);
        });
      }
      b(O, fe);
    };
    K(We, (O) => {
      e(o) === "grid" && e(ue).total === 0 && !e(ue).loading && O(st);
    });
  }
  var at = h(We, 2);
  {
    var Lt = (O) => {
      {
        let fe = /* @__PURE__ */ q(() => JSON.stringify(e(Ke)));
        Gn(
          vu(O, {
            get key() {
              return e(fe);
            },
            get grouped() {
              return e(pe);
            },
            fetchPage: or,
            get look() {
              return e(_t);
            },
            get tall() {
              return e(de);
            },
            onMenu: tn,
            onActivate: Nn,
            onState: (Pe) => g(ye, { ...e(ye), ...Oe(Pe) }, !0)
          }),
          (Pe) => g(Q, Pe, !0),
          () => e(Q)
        );
      }
    };
    K(at, (O) => {
      e(te) && O(Lt);
    });
  }
  var rn = h(Er, 2);
  {
    var _a = (O) => {
      {
        let fe = /* @__PURE__ */ q(() => mn ? null : e(W).name), Pe = /* @__PURE__ */ q(() => e(te) ? null : (ln) => St({ photo: ln }, e(W).at)), dt = /* @__PURE__ */ q(() => mn ? null : kr), Nt = /* @__PURE__ */ q(() => ls ? Wr : null);
        Jw(O, {
          get frames() {
            return e(W).frames;
          },
          get cover() {
            return e(W).cover;
          },
          get origin() {
            return e(W).origin;
          },
          get prints() {
            return e(W).prints;
          },
          get name() {
            return e(fe);
          },
          get still() {
            return e(W).still;
          },
          get fixing() {
            return e(da);
          },
          onfix: rr,
          caption: Ya,
          get onsameday() {
            return e(Pe);
          },
          get back() {
            return e(ua);
          },
          get forward() {
            return e(ar);
          },
          onstep: jr,
          get onreveal() {
            return e(dt);
          },
          get ontakeout() {
            return e(Nt);
          },
          get seeingOut() {
            return e(sr);
          },
          onclose: Fr
        });
      }
    };
    K(rn, (O) => {
      e(W) && O(_a);
    });
  }
  var ba = h(rn, 2);
  {
    var sn = (O) => {
      {
        let fe = /* @__PURE__ */ q(() => Qn(e(ke)));
        Fi(O, {
          get x() {
            return e(ke).x;
          },
          get y() {
            return e(ke).y;
          },
          get items() {
            return e(fe);
          },
          onclose: Ia
        });
      }
    };
    K(ba, (O) => {
      e(ke) && O(sn);
    });
  }
  var Hn = h(ba, 2);
  let Xs;
  var Vs = f(Hn);
  {
    var hf = (O) => {
      {
        let fe = /* @__PURE__ */ q(() => e(A)?.text), Pe = /* @__PURE__ */ q(() => e(A)?.retries.size ? { label: "Try again", run: ne } : null);
        mu(O, {
          error: !0,
          get text() {
            return e(fe);
          },
          get action() {
            return e(Pe);
          },
          onclose: () => g(A, null)
        });
      }
    };
    K(Vs, (O) => {
      e(A) && O(hf);
    });
  }
  var vf = h(Vs, 2);
  {
    var pf = (O) => {
      var fe = ta(), Pe = Xe(fe);
      go(Pe, () => e(j), (dt) => {
        {
          let Nt = /* @__PURE__ */ q(() => e(j)?.text), ln = /* @__PURE__ */ q(() => e(j)?.undo ? { label: "Undo", run: e(j).undo } : null);
          mu(dt, {
            get text() {
              return e(Nt);
            },
            get action() {
              return e(ln);
            },
            onclose: () => g(j, null)
          });
        }
      }), b(O, fe);
    };
    K(vf, (O) => {
      e(j) && O(pf);
    });
  }
  N(() => {
    Ea = Ye(Er, 1, "shell", null, Ea, { bare: e(o) === "grid" }), Xs = Ye(Hn, 1, "status", null, Xs, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(W) || e(Ve) && !e(te))
    });
  }), b(n, pn), Ft();
}
Bt(["click"]);
const Io = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function wu(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function n2(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function _u({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function a2(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const r2 = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, bu = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var s2 = /* @__PURE__ */ E('<span class="svelte-g686va"> </span>'), o2 = /* @__PURE__ */ E('<button class="svelte-g686va"> <!></button>'), l2 = /* @__PURE__ */ E('<button class="svelte-g686va">Select</button>'), i2 = /* @__PURE__ */ E('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), c2 = /* @__PURE__ */ E('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), u2 = /* @__PURE__ */ E('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), d2 = /* @__PURE__ */ E('<p class="failed svelte-g686va" role="alert"> </p>'), f2 = /* @__PURE__ */ E('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), h2 = /* @__PURE__ */ E('<span class="told svelte-g686va">Hidden from Claude</span>'), v2 = /* @__PURE__ */ E('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), p2 = /* @__PURE__ */ E('<span class="none svelte-g686va"> </span>'), g2 = /* @__PURE__ */ E('<span class="badge svelte-g686va"> </span>'), m2 = /* @__PURE__ */ E("<button><!> <!></button>"), w2 = /* @__PURE__ */ E('<p class="svelte-g686va">Loading…</p>'), _2 = /* @__PURE__ */ E('<p class="svelte-g686va"> </p>'), b2 = /* @__PURE__ */ E('<strong class="svelte-g686va"> </strong>'), y2 = /* @__PURE__ */ E('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), x2 = /* @__PURE__ */ E('<div class="foot svelte-g686va" role="status"><!></div>'), k2 = /* @__PURE__ */ E('<img class="large svelte-g686va" alt=""/>'), S2 = /* @__PURE__ */ E('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function M2(n, t) {
  jt(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ V((() => {
    const pe = new URLSearchParams(location.search).get("list");
    return Io.find((_e) => _e.list === pe) ?? Io[0];
  })()), o = /* @__PURE__ */ V([]), l = /* @__PURE__ */ V(null), i = /* @__PURE__ */ V(null), c = /* @__PURE__ */ V(!1), u = /* @__PURE__ */ V(""), d = null, p = /* @__PURE__ */ V(null), v = 0, w = /* @__PURE__ */ V(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), k = 0, _ = /* @__PURE__ */ V(!1), m = /* @__PURE__ */ V(!1), x = /* @__PURE__ */ V([]), S = /* @__PURE__ */ V(""), T = /* @__PURE__ */ V(
    null
    // `{x, y, s}`
  );
  const R = /* @__PURE__ */ q(() => e(m) || e(s).list === "rules");
  async function C(pe = !1) {
    if (pe && (e(c) || !e(l))) return;
    const _e = pe ? v : ++v;
    g(c, !0), g(u, "");
    try {
      const Re = await Yt.out({ list: e(s).list, ...pe ? e(l) : {} });
      if (_e !== v) return;
      g(o, pe ? [...e(o), ...Re.photos] : Re.photos), g(l, Re.next), Re.counts && g(i, Re.counts);
    } catch (Re) {
      _e === v && g(u, Re.message, !0);
    } finally {
      _e === v && g(c, !1);
    }
  }
  function A(pe) {
    history.replaceState(null, "", pe === Io[0] ? "/out" : `/out?list=${pe.list}`), g(s, pe), g(o, []), g(l, null), d = null, g(x, []), H(), scrollTo(0, 0), C();
  }
  async function z(pe, _e) {
    H();
    const Re = pe.shiftKey ? d : null;
    if (e(R)) {
      g(x, n2(e(x), wu(e(o), _e, Re))), d = _e;
      return;
    }
    const qe = Re === null ? !e(o)[_e].hidden : e(o)[Re].hidden, nt = wu(e(o), _e, Re);
    d = _e;
    try {
      const wt = await Yt.hide(nt, qe);
      g(o, a2(e(o), wt.photos, wt.hidden)), g(i, { ...e(i), marked: wt.marked }), g(u, "");
    } catch (wt) {
      g(u, wt.message, !0);
    }
  }
  async function j(pe) {
    try {
      await navigator.clipboard.writeText(pe.join(`
`)), g(S, pe.length === 1 ? "ID copied" : `${ft(pe.length)} IDs copied`, !0), setTimeout(() => g(S, ""), 2e3);
    } catch (_e) {
      g(u, _e.message, !0);
    }
  }
  function I(pe) {
    g(m, pe, !0), g(x, []), d = null;
  }
  function M() {
    g(_, !1), H();
  }
  function D(pe, _e) {
    if (pe.pointerType !== "mouse" || _e.hidden && !e(_) || !_e.th) return;
    const Re = pe.currentTarget.getBoundingClientRect();
    clearTimeout(k), k = setTimeout(
      () => {
        const qe = Re.right + 540 < document.documentElement.clientWidth;
        g(w, {
          src: _u(_e, { large: !0, show: e(_) }),
          x: qe ? Re.right + 10 : Math.max(10, Re.left - 530),
          y: Math.max(10, Math.min(Re.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function H() {
    clearTimeout(k), g(w, null);
  }
  bn(() => (document.title = "Triaged out", C(), H)), zt(() => {
    if (e(o), !e(p) || !e(l)) return;
    const pe = new IntersectionObserver(([_e]) => _e.isIntersecting && C(!0), { rootMargin: "1200px" });
    return pe.observe(e(p)), () => pe.disconnect();
  });
  var G = S2();
  Ct("scroll", _n, H), Ct("blur", _n, M), Ct("visibilitychange", Vu, () => document.hidden && M());
  var B = Xe(G);
  Eo(B, { title: "Triaged out" });
  var ae = h(B, 2), ie = f(ae), $ = f(ie);
  xt($, 17, () => Io, (pe) => pe.list, (pe, _e) => {
    var Re = o2(), qe = f(Re), nt = h(qe);
    {
      var wt = (Et) => {
        var le = s2(), ne = f(le);
        N((Ae) => L(ne, Ae), [() => ft(e(i)[e(_e).list])]), b(Et, le);
      };
      K(nt, (Et) => {
        e(i) && Et(wt);
      });
    }
    N(() => {
      ve(Re, "aria-pressed", e(_e) === e(s)), L(qe, e(_e).title);
    }), X("click", Re, () => A(e(_e))), b(pe, Re);
  });
  var ee = h($, 2), de = f(ee);
  {
    var W = (pe) => {
      var _e = l2();
      N(() => ve(_e, "aria-pressed", e(m))), X("click", _e, () => I(!e(m))), b(pe, _e);
    };
    K(de, (pe) => {
      e(s).list !== "rules" && pe(W);
    });
  }
  var Y = h(de, 2), te = f(Y), Q = h(ie, 2), ye = f(Q), xe = h(ye);
  {
    var ue = (pe) => {
      var _e = fn();
      N((Re) => L(_e, `Another ${Re ?? ""} have no preview to show.`), [() => ft(e(i).no_preview)]), b(pe, _e);
    };
    K(xe, (pe) => {
      e(s).list === "rules" && e(i)?.no_preview && pe(ue);
    });
  }
  var he = h(Q, 2);
  {
    var ke = (pe) => {
      var _e = i2();
      b(pe, _e);
    }, Ve = (pe) => {
      var _e = c2();
      b(pe, _e);
    };
    K(he, (pe) => {
      e(R) ? pe(ke) : e(s).list === "picked" && pe(Ve, 1);
    });
  }
  var Z = h(he, 2);
  {
    var me = (pe) => {
      var _e = u2();
      b(pe, _e);
    };
    K(Z, (pe) => {
      e(_) && pe(me);
    });
  }
  var ce = h(Z, 2);
  {
    var ge = (pe) => {
      var _e = d2(), Re = f(_e);
      N(() => L(Re, `That did not work: ${e(u) ?? ""}`)), b(pe, _e);
    };
    K(ce, (pe) => {
      e(u) && pe(ge);
    });
  }
  var Je = h(ce, 2);
  xt(Je, 23, () => e(o), (pe) => pe.s, (pe, _e, Re) => {
    var qe = m2();
    let nt, wt;
    var Et = f(qe);
    {
      var le = (Fe) => {
        var Oe = f2(), ct = h(f(Oe), 2);
        {
          var vt = (kt) => {
            var pt = fn("Hidden from Claude");
            b(kt, pt);
          };
          K(ct, (kt) => {
            e(s).list !== "rules" && kt(vt);
          });
        }
        b(Fe, Oe);
      }, ne = (Fe) => {
        var Oe = v2(), ct = Xe(Oe), vt = h(ct, 2);
        {
          var kt = (pt) => {
            var J = h2();
            b(pt, J);
          };
          K(vt, (pt) => {
            e(_e).hidden && e(s).list !== "rules" && pt(kt);
          });
        }
        N((pt) => ve(ct, "src", pt), [() => _u(e(_e), { show: e(_) })]), b(Fe, Oe);
      }, Ae = (Fe) => {
        var Oe = p2(), ct = f(Oe);
        N(() => L(ct, e(_e).name ?? "No preview")), b(Fe, Oe);
      };
      K(Et, (Fe) => {
        e(_e).hidden && !e(_) ? Fe(le) : e(_e).th ? Fe(ne, 1) : Fe(Ae, -1);
      });
    }
    var De = h(Et, 2);
    {
      var it = (Fe) => {
        var Oe = g2(), ct = f(Oe);
        N((vt) => L(ct, vt), [() => bu(e(_e))]), b(Fe, Oe);
      }, bt = /* @__PURE__ */ q(() => bu(e(_e)));
      K(De, (Fe) => {
        e(bt) && Fe(it);
      });
    }
    N(
      (Fe, Oe, ct) => {
        nt = Ye(qe, 1, "photo svelte-g686va", null, nt, Fe), ve(qe, "aria-pressed", Oe), ve(qe, "aria-label", `${e(_e).name ?? "Unnamed" ?? ""}${e(_e).hidden ? ", hidden from Claude" : ""}`), ve(qe, "title", e(_e).name), wt = Jt(qe, "", wt, ct);
      },
      [
        () => ({
          hidden: e(_e).hidden,
          selected: e(x).includes(e(_e).s)
        }),
        () => e(R) ? e(x).includes(e(_e).s) : e(_e).hidden,
        () => ({
          "--shape": r2(e(_e)),
          "background-image": e(_e).hidden && !e(_) && e(_e).th ? `url(${Bi(e(_e).th)})` : null
        })
      ]
    ), X("click", qe, (Fe) => z(Fe, e(Re))), Ct("pointerenter", qe, (Fe) => D(Fe, e(_e))), Ct("pointerleave", qe, H), X("contextmenu", qe, (Fe) => {
      Fe.preventDefault(), H(), g(T, { x: Fe.clientX, y: Fe.clientY, s: e(_e).s });
    }), b(pe, qe);
  });
  var tt = h(Je, 2);
  {
    var He = (pe) => {
      var _e = w2();
      b(pe, _e);
    }, Ne = (pe) => {
      var _e = _2(), Re = f(_e);
      N(() => L(Re, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), b(pe, _e);
    };
    K(tt, (pe) => {
      e(c) ? pe(He) : !e(o).length && !e(u) && pe(Ne, 1);
    });
  }
  var Qe = h(tt, 2);
  Gn(Qe, (pe) => g(p, pe), () => e(p));
  var Te = h(ae, 2);
  {
    var Ke = (pe) => {
      var _e = ta(), Re = Xe(_e);
      go(Re, () => e(T), (qe) => {
        {
          let nt = /* @__PURE__ */ q(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((wt) => () => j([wt]))(e(T).s)
            }
          ]);
          Fi(qe, {
            get x() {
              return e(T).x;
            },
            get y() {
              return e(T).y;
            },
            get items() {
              return e(nt);
            },
            onclose: () => g(T, null)
          });
        }
      }), b(pe, _e);
    };
    K(Te, (pe) => {
      e(T) && pe(Ke);
    });
  }
  var lt = h(Te, 2);
  {
    var _t = (pe) => {
      var _e = x2(), Re = f(_e);
      {
        var qe = (wt) => {
          var Et = b2(), le = f(Et);
          N(() => L(le, e(S))), b(wt, Et);
        }, nt = (wt) => {
          var Et = y2(), le = Xe(Et), ne = f(le), Ae = h(le, 2), De = f(Ae), it = h(Ae, 2);
          N(
            (bt) => {
              L(ne, `${bt ?? ""} selected`), L(De, `Copy ${e(x).length === 1 ? "ID" : "IDs"}`);
            },
            [() => ft(e(x).length)]
          ), X("click", Ae, () => j(e(x))), X("click", it, () => g(x, [])), b(wt, Et);
        };
        K(Re, (wt) => {
          e(S) ? wt(qe) : wt(nt, -1);
        });
      }
      b(pe, _e);
    };
    K(lt, (pe) => {
      (e(x).length || e(S)) && pe(_t);
    });
  }
  var Ie = h(lt, 2);
  {
    var Ze = (pe) => {
      var _e = k2();
      let Re;
      N(() => {
        ve(_e, "src", e(w).src), Re = Jt(_e, "", Re, {
          left: `${e(w).x ?? ""}px`,
          top: `${e(w).y ?? ""}px`
        });
      }), b(pe, _e);
    };
    K(Ie, (pe) => {
      e(w) && pe(Ze);
    });
  }
  N(() => {
    ve(Y, "aria-pressed", e(_)), L(te, e(_) ? "Blur hidden photos" : "Show hidden photos"), L(ye, `${e(s).about ?? ""} `);
  }), X("click", Y, () => e(_) ? M() : g(_, !0)), b(n, G), Ft();
}
Bt(["click", "contextmenu"]);
var E2 = /* @__PURE__ */ E('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), T2 = /* @__PURE__ */ E('<img class="whole svelte-1v0n1ex" alt=""/>'), A2 = /* @__PURE__ */ E("<div></div> <!>", 1);
function wi(n, t) {
  jt(t, !0);
  let a = se(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = se(t, "onpress", 3, () => {
  }), s = se(t, "word", 3, "marked"), o = se(t, "good", 3, !1);
  const l = 350;
  let i = /* @__PURE__ */ V(
    null
    // `{s, x, y}`
  ), c = 0;
  function u(m, x) {
    if (m.pointerType !== "mouse") return;
    const S = m.currentTarget.getBoundingClientRect();
    clearTimeout(c), c = setTimeout(
      () => {
        const T = S.right + 340 < document.documentElement.clientWidth;
        g(
          i,
          {
            s: x.s,
            x: T ? S.right + 10 : S.left - 330,
            y: Math.max(10, Math.min(S.top - 60, window.innerHeight - 340))
          },
          !0
        );
      },
      l
    );
  }
  function d() {
    clearTimeout(c), g(i, null);
  }
  zt(() => () => clearTimeout(c));
  var p = A2();
  Ct("scroll", _n, d);
  var v = Xe(p);
  let w;
  xt(v, 23, () => t.faces, (m) => m.id, (m, x, S) => {
    var T = E2();
    let R;
    var C = f(T);
    N(
      (A, z, j) => {
        ve(T, "aria-pressed", A), ve(T, "aria-label", `Face ${e(S) + 1}${z ?? ""}`), R = Ye(T, 1, "svelte-1v0n1ex", null, R, j), ve(C, "src", `/f/${e(x).id ?? ""}`);
      },
      [
        () => a().has(e(x).id),
        () => a().has(e(x).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(x).id) })
      ]
    ), X("click", T, () => r()(e(x))), Ct("pointerenter", T, (A) => u(A, e(x))), Ct("pointerleave", T, d), b(m, T);
  });
  var k = h(v, 2);
  {
    var _ = (m) => {
      var x = T2();
      let S;
      N(
        (T) => {
          ve(x, "src", T), S = Jt(x, "", S, {
            left: `${e(i).x ?? ""}px`,
            top: `${e(i).y ?? ""}px`
          });
        },
        [() => Es(e(i).s)]
      ), b(m, x);
    };
    K(k, (m) => {
      e(i) && m(_);
    });
  }
  N(() => w = Ye(v, 1, "faces svelte-1v0n1ex", null, w, { good: o() })), b(n, p), Ft();
}
Bt(["click"]);
var R2 = /* @__PURE__ */ E('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), P2 = /* @__PURE__ */ E('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), z2 = /* @__PURE__ */ E('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function yu(n, t) {
  jt(t, !0);
  let a = se(t, "busy", 3, !1), r = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ V(qt(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      g(s, null), g(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      g(s, (await Yt.faces({ grp: t.group.grp })).faces, !0);
    } catch (A) {
      t.onfail(A);
    }
  }
  function i(A) {
    A.preventDefault(), $a(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(Jv(e(r), t.group, e(s) ?? [], e(o)));
  }
  var c = z2(), u = f(c);
  xt(u, 20, () => t.group.faces.slice(0, 8), (A) => A, (A, z) => {
    var j = R2();
    N(() => ve(j, "src", `/f/${z ?? ""}`)), b(A, j);
  });
  var d = h(u, 2), p = f(d), v = h(p, 2), w = h(d, 2), k = f(w), _ = f(k), m = h(k, 2), x = f(m), S = h(m, 2), T = f(S), R = h(w, 2);
  {
    var C = (A) => {
      var z = P2(), j = f(z), I = f(j), M = h(j, 2);
      wi(M, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (D) => g(o, si(e(o), D.id), !0)
      }), N((D) => L(I, D), [
        () => e(o).size ? `${ft(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), b(A, z);
    };
    K(R, (A) => {
      e(s) && A(C);
    });
  }
  N(
    (A, z) => {
      ve(p, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), ve(p, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), v.disabled = A, L(_, `${z ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), ve(m, "aria-expanded", e(s) !== null), L(x, e(s) ? "Hide them" : "See them all"), S.disabled = a(), L(T, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !$a(e(r)),
      () => ft(t.group.photos)
    ]
  ), Ct("submit", d, i), ps(p, () => e(r), (A) => g(r, A)), X("click", m, l), X("click", S, () => t.onanswer({ action: "nobody", grp: t.group.grp })), b(n, c), Ft();
}
Bt(["click"]);
var O2 = /* @__PURE__ */ E('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), C2 = /* @__PURE__ */ E('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), L2 = /* @__PURE__ */ E('<p class="svelte-16n09hc">Loading…</p>'), N2 = /* @__PURE__ */ E('<p class="svelte-16n09hc"> </p>'), xu = /* @__PURE__ */ E('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), I2 = /* @__PURE__ */ E('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), ku = /* @__PURE__ */ E("<button> </button>"), D2 = /* @__PURE__ */ E('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), j2 = /* @__PURE__ */ E('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), F2 = /* @__PURE__ */ E('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), B2 = /* @__PURE__ */ E('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!>', 1);
function H2(n, t) {
  jt(t, !0);
  let a = se(t, "busy", 3, !1), r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(
    []
    // what was taken for them and is not
  ), o = /* @__PURE__ */ V(qt(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ V(qt(
    /* @__PURE__ */ new Set()
    // of the rejected, those that are them after all
  )), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V(""), u = /* @__PURE__ */ V(!1);
  zt(() => {
    t.version;
    const B = t.person.id;
    let ae = !0;
    return Yt.faces({ person: B }).then(
      (ie) => {
        ae && (g(r, ie.faces), g(s, ie.wrong), g(o, yc(e(o), e(r)), !0), g(l, yc(e(l), e(s)), !0));
      },
      (ie) => ae && t.onfail(ie)
    ), () => ae = !1;
  });
  const d = /* @__PURE__ */ q(() => Qv(e(r) ?? [])), p = (B) => g(o, si(e(o), B.id), !0);
  async function v(B) {
    await t.onanswer(B) && (g(o, /* @__PURE__ */ new Set(), !0), g(i, ""));
  }
  async function w(B) {
    B.preventDefault();
    const ae = $a(e(c));
    if (!ae || ae === t.person.name) return g(u, !1);
    const ie = t.people.find(($) => $.id !== t.person.id && $.name.toLowerCase() === ae.toLowerCase());
    ie && !confirm(`${ie.name} is already here. Make ${t.person.name} and ${ie.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: ae }) && g(u, !1);
  }
  function k() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const _ = (B) => t.onanswer({ action: "yes", person: t.person.id, faces: B });
  var m = B2(), x = Xe(m), S = f(x);
  {
    var T = (B) => {
      var ae = O2(), ie = f(ae);
      dl(ie, !0);
      var $ = h(ie, 2), ee = h($, 2);
      N(() => $.disabled = a()), Ct("submit", ae, w), ps(ie, () => e(c), (de) => g(c, de)), X("click", ee, () => g(u, !1)), b(B, ae);
    }, R = (B) => {
      var ae = C2(), ie = Xe(ae), $ = f(ie), ee = h(ie, 2), de = f(ee), W = h(ee, 2), Y = h(W, 2);
      N(
        (te) => {
          L($, t.person.name), L(de, `See ${te ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), Y.disabled = a();
        },
        [() => ft(t.person.photos)]
      ), X("click", ee, () => location.assign(`/?person=${t.person.id}`)), X("click", W, () => (g(c, t.person.name, !0), g(u, !0))), X("click", Y, k), b(B, ae);
    };
    K(S, (B) => {
      e(u) ? B(T) : B(R, -1);
    });
  }
  var C = h(x, 2);
  {
    var A = (B) => {
      var ae = L2();
      b(B, ae);
    }, z = (B) => {
      var ae = N2(), ie = f(ae);
      N(() => L(ie, `No faces are ${t.person.name ?? ""}’s any more.`)), b(B, ae);
    }, j = (B) => {
      var ae = I2(), ie = Xe(ae), $ = f(ie);
      xt($, 17, () => e(d), (te) => te.level, (te, Q) => {
        var ye = xu(), xe = f(ye), ue = h(xe), he = f(ue);
        N(
          (ke) => {
            L(xe, `${e(Q).title ?? ""} `), L(he, ke);
          },
          [() => ft(e(Q).faces.length)]
        ), X("click", ye, () => document.getElementById(e(Q).level)?.scrollIntoView({ behavior: "smooth" })), b(te, ye);
      });
      var ee = h($, 2);
      {
        var de = (te) => {
          var Q = xu(), ye = f(Q), xe = h(ye), ue = f(xe);
          N(
            (he) => {
              L(ye, `Not ${t.person.name ?? ""} `), L(ue, he);
            },
            [() => ft(e(s).length)]
          ), X("click", Q, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), b(te, Q);
        };
        K(ee, (te) => {
          e(s).length && te(de);
        });
      }
      var W = h(ie, 2), Y = f(W);
      N(() => L(Y, `Press the ones that are not ${t.person.name ?? ""}.`)), b(B, ae);
    };
    K(C, (B) => {
      e(r) === null ? B(A) : e(d).length ? B(j, -1) : B(z, 1);
    });
  }
  var I = h(C, 2);
  xt(I, 17, () => e(d), (B) => B.level, (B, ae) => {
    const ie = /* @__PURE__ */ q(() => e(ae).faces.filter((ue) => !e(o).has(ue.id)).map((ue) => ue.id));
    var $ = D2(), ee = f($), de = f(ee), W = f(de), Y = h(de, 2);
    {
      var te = (ue) => {
        var he = ku(), ke = f(he);
        N(() => {
          he.disabled = a() || !e(ie).length, L(ke, e(ie).length < e(ae).faces.length ? "The unmarked ones are right" : "These are all right");
        }), X("click", he, () => _(e(ie))), b(ue, he);
      };
      K(Y, (ue) => {
        e(ae).level !== "said" && ue(te);
      });
    }
    var Q = h(ee, 2), ye = f(Q), xe = h(Q, 2);
    wi(xe, {
      get faces() {
        return e(ae).faces;
      },
      get marked() {
        return e(o);
      },
      word: "not them",
      onpress: p
    }), N(() => {
      ve($, "id", e(ae).level), L(W, e(ae).title), L(ye, e(ae).about);
    }), b(B, $);
  });
  var M = h(I, 2);
  {
    var D = (B) => {
      var ae = j2(), ie = f(ae), $ = f(ie), ee = f($), de = h($, 2);
      {
        var W = (ye) => {
          var xe = ku(), ue = f(xe);
          N(
            (he) => {
              xe.disabled = a(), L(ue, `${he ?? ""} ${t.person.name ?? ""}`);
            },
            [
              () => e(l).size === 1 ? "This one is" : `These ${ft(e(l).size)} are`
            ]
          ), X("click", xe, () => _([...e(l)])), b(ye, xe);
        };
        K(de, (ye) => {
          e(l).size && ye(W);
        });
      }
      var Y = h(ie, 2), te = f(Y), Q = h(Y, 2);
      wi(Q, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(l);
        },
        word: "them after all",
        good: !0,
        onpress: (ye) => g(l, si(e(l), ye.id), !0)
      }), N(() => {
        L(ee, `Not ${t.person.name ?? ""}`), L(te, `Taken for ${t.person.name ?? ""} until you said otherwise. Press any that are ${t.person.name ?? ""} after all.`);
      }), b(B, ae);
    };
    K(M, (B) => {
      e(s).length && B(D);
    });
  }
  var H = h(M, 2);
  {
    var G = (B) => {
      var ae = F2(), ie = f(ae), $ = f(ie), ee = h(ie, 2), de = f(ee), W = h(ee, 2), Y = h(W, 2), te = h(Y, 2);
      N(
        (Q, ye) => {
          L($, Q), ee.disabled = a(), L(de, `Not ${t.person.name ?? ""}`), Y.disabled = ye;
        },
        [
          () => ft(e(o).size),
          () => a() || !$a(e(i))
        ]
      ), Ct("submit", ae, (Q) => {
        Q.preventDefault(), $a(e(i)) && v({
          action: "name",
          name: $a(e(i)),
          faces: [...e(o)]
        });
      }), X("click", ee, () => v({
        action: "not",
        person: t.person.id,
        faces: [...e(o)]
      })), ps(W, () => e(i), (Q) => g(i, Q)), X("click", te, () => g(o, /* @__PURE__ */ new Set(), !0)), b(B, ae);
    };
    K(H, (B) => {
      e(o).size && B(G);
    });
  }
  b(n, m), Ft();
}
Bt(["click"]);
var q2 = /* @__PURE__ */ E("<option></option>"), U2 = /* @__PURE__ */ E('<p class="failed svelte-1rro77u" role="alert"> </p>'), W2 = /* @__PURE__ */ E('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), Y2 = /* @__PURE__ */ E('<p class="svelte-1rro77u">Loading…</p>'), K2 = /* @__PURE__ */ E('<p class="svelte-1rro77u">The faces are not here yet. The next backup of the library brings them.</p>'), G2 = /* @__PURE__ */ E('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), X2 = /* @__PURE__ */ E('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), V2 = /* @__PURE__ */ E('<img alt="" draggable="false" class="svelte-1rro77u"/>'), J2 = /* @__PURE__ */ E('<span class="blank svelte-1rro77u"></span>'), Z2 = /* @__PURE__ */ E('<span class="unsure svelte-1rro77u"> </span>'), Q2 = /* @__PURE__ */ E('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), $2 = /* @__PURE__ */ E('<section class="named svelte-1rro77u" aria-label="Named"></section>'), ex = /* @__PURE__ */ E('<div class="end svelte-1rro77u"><button> </button></div>'), tx = /* @__PURE__ */ E('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), nx = /* @__PURE__ */ E("<button>Show more</button>"), ax = /* @__PURE__ */ E("<button> </button>"), rx = /* @__PURE__ */ E('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!> <!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), sx = /* @__PURE__ */ E('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function ox(n, t) {
  jt(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(""), o = /* @__PURE__ */ V(!1), l = /* @__PURE__ */ V(0), i = /* @__PURE__ */ V(qt(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ V(qt(bc)), u = /* @__PURE__ */ V(!1), d = /* @__PURE__ */ V(!1);
  const p = /* @__PURE__ */ q(() => e(r)?.people.find(($) => $.id === e(i)) ?? null), v = /* @__PURE__ */ q(() => Vv(e(r)?.groups ?? [])), w = /* @__PURE__ */ q(() => e(u) ? [...e(v).likely, ...e(v).others] : e(v).likely), k = ($) => g(s, $.message, !0);
  let _ = 0;
  async function m() {
    clearTimeout(_);
    try {
      g(r, await Yt.people()), Mi(l);
    } catch ($) {
      k($);
    }
    e(r)?.matching && (_ = setTimeout(m, 1200));
  }
  async function x($) {
    if (e(o)) return !1;
    g(o, !0), g(s, "");
    try {
      const { person: ee } = await Yt.name($);
      return await m(), $.action === "rename" && S(ee, !0), !0;
    } catch (ee) {
      return k(ee), !1;
    } finally {
      g(o, !1);
    }
  }
  function S($, ee = !1) {
    const de = $ ? `/people?who=${$}` : "/people";
    ee ? history.replaceState(null, "", de) : history.pushState(null, "", de), g(i, $, !0), scrollTo(0, 0);
  }
  bn(() => {
    m();
    const $ = ({ data: ee }) => ee.signedOut && location.replace("/login");
    return navigator.serviceWorker?.addEventListener("message", $), () => {
      clearTimeout(_), navigator.serviceWorker?.removeEventListener("message", $);
    };
  }), zt(() => {
    document.title = e(p) ? `${e(p).name} · People` : "People";
  });
  var T = sx();
  Ct("popstate", _n, () => g(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var R = Xe(T);
  Eo(R, { title: "People" });
  var C = h(R, 2);
  xt(C, 21, () => e(r)?.people ?? [], ($) => $.id, ($, ee) => {
    var de = q2(), W = {};
    N(() => {
      W !== (W = e(ee).name) && (de.value = (de.__value = e(ee).name) ?? "");
    }), b($, de);
  });
  var A = h(C, 2), z = f(A);
  {
    var j = ($) => {
      var ee = U2(), de = f(ee);
      N(() => L(de, `That did not work: ${e(s) ?? ""}`)), b($, ee);
    };
    K(z, ($) => {
      e(s) && $(j);
    });
  }
  var I = h(z, 2);
  {
    var M = ($) => {
      var ee = W2();
      b($, ee);
    };
    K(I, ($) => {
      e(r)?.failed && $(M);
    });
  }
  var D = h(I, 2);
  {
    var H = ($) => {
      var ee = ta(), de = Xe(ee);
      {
        var W = (Y) => {
          var te = Y2();
          b(Y, te);
        };
        K(de, (Y) => {
          e(s) || Y(W);
        });
      }
      b($, ee);
    }, G = ($) => {
      var ee = K2();
      b($, ee);
    }, B = ($) => {
      var ee = G2();
      b($, ee);
    }, ae = ($) => {
      var ee = X2(), de = Xe(ee), W = h(de, 2);
      go(W, () => e(p).id, (Y) => {
        H2(Y, {
          get person() {
            return e(p);
          },
          get people() {
            return e(r).people;
          },
          get version() {
            return e(l);
          },
          get busy() {
            return e(o);
          },
          onanswer: x,
          onfail: k
        });
      }), X("click", de, () => S(null)), b($, ee);
    }, ie = ($) => {
      var ee = rx(), de = Xe(ee);
      {
        var W = (Te) => {
          var Ke = $2();
          xt(Ke, 21, () => e(r).people, (lt) => lt.id, (lt, _t) => {
            var Ie = Q2(), Ze = f(Ie);
            {
              var pe = (ne) => {
                var Ae = V2();
                N(() => ve(Ae, "src", `/f/${e(_t).face ?? ""}`)), b(ne, Ae);
              }, _e = (ne) => {
                var Ae = J2();
                b(ne, Ae);
              };
              K(Ze, (ne) => {
                e(_t).face ? ne(pe) : ne(_e, -1);
              });
            }
            var Re = h(Ze, 2), qe = f(Re), nt = h(Re, 2), wt = f(nt), Et = h(nt, 2);
            {
              var le = (ne) => {
                var Ae = Z2(), De = f(Ae);
                N((it) => L(De, `${it ?? ""} to check`), [() => ft(e(_t).unsure)]), b(ne, Ae);
              };
              K(Et, (ne) => {
                e(_t).unsure && ne(le);
              });
            }
            N(
              (ne) => {
                L(qe, e(_t).name), L(wt, `${ne ?? ""} ${e(_t).photos === 1 ? "photo" : "photos"}`);
              },
              [() => ft(e(_t).photos)]
            ), X("click", Ie, () => S(e(_t).id)), b(lt, Ie);
          }), b(Te, Ke);
        };
        K(de, (Te) => {
          e(r).people.length && Te(W);
        });
      }
      var Y = h(de, 2);
      {
        var te = (Te) => {
          var Ke = tx(), lt = h(f(Ke), 4);
          xt(lt, 17, () => e(v).pets.slice(0, e(d) ? void 0 : a), (Ze) => Ze.grp, (Ze, pe) => {
            yu(Ze, {
              get group() {
                return e(pe);
              },
              get busy() {
                return e(o);
              },
              onanswer: x,
              onfail: k
            });
          });
          var _t = h(lt, 2);
          {
            var Ie = (Ze) => {
              var pe = ex(), _e = f(pe), Re = f(_e);
              N((qe) => L(Re, `Show all ${qe ?? ""}`), [() => ft(e(v).pets.length)]), X("click", _e, () => g(d, !0)), b(Ze, pe);
            };
            K(_t, (Ze) => {
              e(v).pets.length > a && !e(d) && Ze(Ie);
            });
          }
          b(Te, Ke);
        };
        K(Y, (Te) => {
          e(v).pets.length && Te(te);
        });
      }
      var Q = h(Y, 2), ye = f(Q), xe = f(ye), ue = h(ye, 2), he = f(ue);
      {
        var ke = (Te) => {
          var Ke = fn("Finding more photos of the people you named…");
          b(Te, Ke);
        }, Ve = (Te) => {
          var Ke = fn();
          N((lt) => L(Ke, `${lt ?? ""} ${e(v).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => ft(e(v).likely.length)]), b(Te, Ke);
        }, Z = (Te) => {
          var Ke = fn("Everybody you seem to know has a name.");
          b(Te, Ke);
        };
        K(he, (Te) => {
          e(r).matching ? Te(ke) : e(v).likely.length ? Te(Ve, 1) : Te(Z, -1);
        });
      }
      var me = h(he, 2);
      {
        var ce = (Te) => {
          var Ke = fn("More photos of whoever you name here are found at home, after the next Apply to grid and backup there.");
          b(Te, Ke);
        };
        K(me, (Te) => {
          mn && Te(ce);
        });
      }
      var ge = h(ue, 2);
      xt(ge, 17, () => e(w).slice(0, e(c)), (Te) => Te.grp, (Te, Ke) => {
        yu(Te, {
          get group() {
            return e(Ke);
          },
          get busy() {
            return e(o);
          },
          onanswer: x,
          onfail: k
        });
      });
      var Je = h(ge, 2), tt = f(Je);
      {
        var He = (Te) => {
          var Ke = nx();
          X("click", Ke, () => g(c, e(c) + bc)), b(Te, Ke);
        };
        K(tt, (Te) => {
          e(w).length > e(c) && Te(He);
        });
      }
      var Ne = h(tt, 2);
      {
        var Qe = (Te) => {
          var Ke = ax(), lt = f(Ke);
          N((_t) => L(lt, `Include ${_t ?? ""} who look like strangers`), [() => ft(e(v).others.length)]), X("click", Ke, () => g(u, !0)), b(Te, Ke);
        };
        K(Ne, (Te) => {
          e(v).others.length && !e(u) && Te(Qe);
        });
      }
      N(() => L(xe, e(r).people.length ? "Who else is here" : "Who is here")), b($, ee);
    };
    K(D, ($) => {
      e(r) === null ? $(H) : !e(r).ready && mn ? $(G, 1) : e(r).ready ? e(p) ? $(ae, 3) : $(ie, -1) : $(B, 2);
    });
  }
  b(n, T), Ft();
}
Bt(["click"]);
Ev();
zi();
const lx = { "/accounts": hp, "/add": Xg, "/people": ox, "/out": M2 };
Dh(lx[location.pathname] ?? t2, { target: document.getElementById("app") });
