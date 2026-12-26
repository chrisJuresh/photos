var Vs = Array.isArray, ec = Array.prototype.indexOf, Ya = Array.prototype.includes, ns = Array.from, tc = Object.defineProperty, $r = Object.getOwnPropertyDescriptor, nc = Object.getOwnPropertyDescriptors, rc = Object.prototype, ac = Array.prototype, kl = Object.getPrototypeOf, Ro = Object.isExtensible;
function sc(e) {
  return typeof e == "function";
}
const vn = () => {
};
function oc(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Sl() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function lc(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function Ir(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const $t = 2, na = 4, rs = 8, El = 1 << 24, Dn = 16, zn = 32, gr = 64, Ms = 128, jn = 512, Wt = 1024, Gt = 2048, Zn = 4096, hn = 8192, Mn = 16384, Kr = 32768, As = 1 << 25, Tr = 65536, Ua = 1 << 17, ic = 1 << 18, ua = 1 << 19, cc = 1 << 20, ar = 1 << 25, qr = 65536, Wa = 1 << 21, ea = 1 << 22, Sr = 1 << 23, Dr = Symbol("$state"), uc = Symbol("legacy props"), dc = Symbol(""), Tl = Symbol("attributes"), Rs = Symbol("class"), Ps = Symbol("style"), Cs = Symbol("text"), Fa = Symbol("form reset"), Ma = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), fc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function vc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function hc() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function pc(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function gc(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function mc() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function _c(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function bc() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function wc(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function yc() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function xc() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function kc() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Sc() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Ec = 1, Tc = 2, Ml = 4, Mc = 8, Ac = 16, Rc = 1, Pc = 4, Cc = 8, Lc = 16, Oc = 1, Nc = 2, Ic = 4, Al = 1, Dc = 2, Ut = Symbol("uninitialized"), jc = "http://www.w3.org/1999/xhtml";
function zc() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Fc() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function qc() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Rl(e) {
  return e === this.v;
}
function Bc(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Pl(e) {
  return !Bc(e, this.v);
}
let ln = null;
function ra(e) {
  ln = e;
}
function bt(e, t = !1, r) {
  ln = {
    p: ln,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      ot
    ),
    l: null
  };
}
function wt(e) {
  var t = (
    /** @type {ComponentContext} */
    ln
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      Vl(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, ln = t.p, e ?? /** @type {T} */
  {};
}
function Cl() {
  return !0;
}
let Or = [];
function Ll() {
  var e = Or;
  Or = [], oc(e);
}
function Wn(e) {
  if (Or.length === 0 && !ka) {
    var t = Or;
    queueMicrotask(() => {
      t === Or && Ll();
    });
  }
  Or.push(e);
}
function Hc() {
  for (; Or.length > 0; )
    Ll();
}
function Ol(e) {
  var t = ot;
  if (t === null)
    return ut.f |= Sr, e;
  if ((t.f & Kr) === 0 && (t.f & na) === 0)
    throw e;
  kr(e, t);
}
function kr(e, t) {
  if (!(t !== null && (t.f & Mn) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Ms) !== 0) {
        if ((t.f & Kr) === 0)
          throw e;
        try {
          t.b.error(e);
          return;
        } catch (r) {
          e = r;
        }
      }
      t = t.parent;
    }
    throw e;
  }
}
const Kc = -7169;
function jt(e, t) {
  e.f = e.f & Kc | t;
}
function Js(e) {
  (e.f & jn) !== 0 || e.deps === null ? jt(e, Wt) : jt(e, Zn);
}
function Nl(e) {
  if (e !== null)
    for (const t of e)
      (t.f & $t) === 0 || (t.f & qr) === 0 || (t.f ^= qr, Nl(
        /** @type {Derived} */
        t.deps
      ));
}
function Il(e, t, r) {
  (e.f & Gt) !== 0 ? t.add(e) : (e.f & Zn) !== 0 && r.add(e), Nl(e.deps), jt(e, Wt);
}
let Oa = !1;
function Yc(e) {
  var t = Oa;
  try {
    return Oa = !1, [e(), Oa];
  } finally {
    Oa = t;
  }
}
function Dl(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, Wn(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Po = !1;
function Uc() {
  Po || (Po = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[Fa]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Wc(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  Ra(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function ir(e) {
  var t = ut, r = ot;
  Fn(null), or(null);
  try {
    return e();
  } finally {
    Fn(t), or(r);
  }
}
function Gc(e, t, r, a = r) {
  e.addEventListener(t, () => ir(r));
  const s = (
    /** @type {any} */
    e[Fa]
  );
  s ? e[Fa] = () => {
    s(), a(!0);
  } : e[Fa] = () => a(!0), Uc();
}
function Xc(e) {
  let t = 0, r = Br(0), a;
  return () => {
    to() && (n(r), as(() => (t === 0 && (a = on(() => e(() => Sa(r)))), t += 1, () => {
      Wn(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, Sa(r));
      });
    })));
  };
}
var Vc = Tr | ua;
function Jc(e, t, r, a) {
  new Zc(e, t, r, a);
}
class Zc {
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
  #r = null;
  /** @type {BoundaryProps} */
  #t;
  /** @type {((anchor: Node) => void)} */
  #l;
  /** @type {Effect} */
  #a;
  /** @type {Effect | null} */
  #o = null;
  /** @type {Effect | null} */
  #n = null;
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
  #_ = Xc(() => (this.#d = Br(this.#p), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, r, a, s) {
    this.#e = t, this.#t = r, this.#l = (o) => {
      var l = (
        /** @type {Effect} */
        ot
      );
      l.b = this, l.f |= Ms, a(o);
    }, this.parent = /** @type {Effect} */
    ot.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Pa(() => {
      this.#v();
    }, Vc);
  }
  #m() {
    try {
      this.#o = Nn(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#b(t);
    Wn(s), r && (this.#i = Nn(() => {
      r(
        this.#e,
        () => t,
        () => a
      );
    }));
  }
  /**
   * Creates the `reset` function for a failed boundary, along with a function
   * that invokes `onerror` with it (if provided)
   * @param {unknown} error
   * @returns {{ reset: () => void, invoke_onerror: () => void }}
   */
  #b(t) {
    var r = !1, a = !1;
    const s = () => {
      if (r) {
        qc();
        return;
      }
      r = !0, a && Sc(), this.#i !== null && zr(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (l) {
        kr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#n = Nn(() => t(this.#e)), Wn(() => {
      var r = this.#s = document.createDocumentFragment(), a = pr();
      r.append(a), this.#o = this.#h(() => Nn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, zr(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        at
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = Nn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        ro(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = Nn(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          at
        );
    } catch (r) {
      this.error(r);
    }
  }
  /**
   * @param {Batch} batch
   */
  #w(t) {
    this.is_pending = !1, t.transfer_effects(this.#f, this.#g);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    Il(t, this.#f, this.#g);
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
  #h(t) {
    var r = ot, a = ut, s = ln;
    or(this.#a), Fn(this.#a), ra(this.#a.ctx);
    try {
      return Mr.ensure(), t();
    } catch (o) {
      return Ol(o), null;
    } finally {
      or(r), Fn(a), ra(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #k(t, r) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(t, r);
      return;
    }
    this.#c += t, this.#c === 0 && (this.#w(r), this.#n && zr(this.#n, () => {
      this.#n = null;
    }), this.#s && (this.#e.before(this.#s), this.#s = null));
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary,
   * and controls when the current `pending` snippet (if any) is removed.
   * Do not call from inside the class
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  update_pending_count(t, r) {
    this.#k(t, r), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, Wn(() => {
      this.#u = !1, this.#d && aa(this.#d, this.#p);
    }));
  }
  get_effect_pending() {
    return this.#_(), n(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(t) {
    if (!this.#t.onerror && !this.#t.failed)
      throw t;
    at?.is_fork ? (this.#o && at.skip_effect(this.#o), this.#n && at.skip_effect(this.#n), this.#i && at.skip_effect(this.#i), at.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (yn(this.#o), this.#o = null), this.#n && (yn(this.#n), this.#n = null), this.#i && (yn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), r && (this.#i = this.#h(() => {
        try {
          return Nn(() => {
            var i = (
              /** @type {Effect} */
              ot
            );
            i.b = this, i.f |= Ms, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return kr(
            i,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    Wn(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        kr(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => kr(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function Qc(e, t, r, a) {
  const s = Ea;
  var o = e.filter((g) => !g.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    ot
  ), c = $c(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & Mn) === 0) {
      c();
      try {
        a([...l, ...g]);
      } catch (w) {
        kr(w, i);
      }
      Ga();
    }
  }
  var p = jl();
  if (r.length === 0) {
    u.then(() => d([])).finally(p);
    return;
  }
  function v() {
    Promise.all(r.map((g) => /* @__PURE__ */ eu(g))).then(d).catch((g) => kr(g, i)).finally(p);
  }
  u ? u.then(() => {
    c(), v(), Ga();
  }) : v();
}
function $c() {
  var e = (
    /** @type {Effect} */
    ot
  ), t = ut, r = ln, a = (
    /** @type {Batch} */
    at
  );
  return function(o = !0) {
    or(e), Fn(t), ra(r), o && (e.f & Mn) === 0 && (a?.activate(), a?.apply());
  };
}
function Ga(e = !0) {
  or(null), Fn(null), ra(null), e && at?.deactivate();
}
function jl() {
  var e = (
    /** @type {Effect} */
    ot
  ), t = e.b, r = (
    /** @type {Batch} */
    at
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function Ea(e) {
  var t = $t | Gt;
  return ot !== null && (ot.f |= ua), {
    ctx: ln,
    deps: null,
    effects: null,
    equals: Rl,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Ut
    ),
    wv: 0,
    parent: ot,
    ac: null
  };
}
const _a = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function eu(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    ot
  );
  a === null && hc();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = Br(
    /** @type {V} */
    Ut
  ), l = !ut, i = /* @__PURE__ */ new Set();
  return gu(() => {
    var c = (
      /** @type {Effect} */
      ot
    ), u = Sl();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (g) => {
        g !== Ma && u.reject(g);
      }).finally(Ga);
    } catch (g) {
      u.reject(g), Ga();
    }
    var d = (
      /** @type {Batch} */
      at
    );
    if (l) {
      if ((c.f & Kr) !== 0)
        var p = jl();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(_a);
      else
        for (const g of i.values())
          g.reject(_a);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const v = (g, w = void 0) => {
      p?.(), i.delete(u), w !== _a && (d.activate(), w ? (o.f |= Sr, aa(o, w)) : ((o.f & Sr) !== 0 && (o.f ^= Sr), aa(o, g)), d.deactivate());
    };
    u.promise.then(v, (g) => v(null, g || "unknown"));
  }), Ra(() => {
    for (const c of i)
      c.reject(_a);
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
function j(e) {
  const t = /* @__PURE__ */ Ea(e);
  return ei(t), t;
}
// @__NO_SIDE_EFFECTS__
function Zs(e) {
  const t = /* @__PURE__ */ Ea(e);
  return t.equals = Pl, t;
}
function tu(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      yn(
        /** @type {Effect} */
        t[r]
      );
  }
}
function Qs(e) {
  var t, r = ot, a = e.parent;
  if (!mr && a !== null && e.v !== Ut && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Mn | hn)) !== 0)
    return zc(), e.v;
  or(a);
  try {
    e.f &= ~qr, tu(e), t = ai(e);
  } finally {
    or(r);
  }
  return t;
}
function zl(e) {
  var t = Qs(e);
  if (!e.equals(t) && (e.wv = ni(), (!at?.is_fork || e.deps === null) && (at !== null ? (at.capture(e, t, !0), Ls?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    jt(e, Wt);
    return;
  }
  mr || (Gn !== null ? (to() || at?.is_fork) && Gn.set(e, t) : Js(e));
}
function nu(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && ir(() => {
        t.ac.abort(Ma), t.ac = null;
      }), t.fn !== null && (t.teardown = vn), Ta(t, 0), no(t));
}
function Fl(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && sa(t);
}
let is = null, Ur = null, at = null, Ls = null, Gn = null, Os = null, ka = !1, cs = !1, Jr = null, qa = null;
var Co = 0;
let ru = 1;
class Mr {
  id = ru++;
  /** True as soon as `#process` was called */
  #e = !1;
  linked = !0;
  /** @type {Batch | null} */
  #r = null;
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
  #a = /* @__PURE__ */ new Set();
  /**
   * The number of async effects that are currently in flight
   */
  #o = 0;
  /**
   * Async effects that are currently in flight, _not_ inside a pending boundary
   * @type {Map<Effect, number>}
   */
  #n = /* @__PURE__ */ new Map();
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
    Ur === null ? is = Ur = this : (Ur.#t = this, this.#r = Ur), Ur = this;
  }
  #_() {
    if (this.is_fork) return !0;
    for (const a of this.#n.keys()) {
      for (var t = a, r = !1; t.parent !== null; ) {
        if (this.#f.has(t)) {
          r = !0;
          break;
        }
        t = t.parent;
      }
      if (!r)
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
  unskip_effect(t, r = (a) => this.schedule(a)) {
    var a = this.#f.get(t);
    if (a) {
      this.#f.delete(t);
      for (var s of a.d)
        jt(s, Gt), r(s);
      for (s of a.m)
        jt(s, Zn), r(s);
    }
    this.#g.add(t);
  }
  #m() {
    this.#e = !0, Co++ > 1e3 && (this.#h(), su());
    for (const c of this.#c)
      this.#u.delete(c), jt(c, Gt), this.schedule(c);
    for (const c of this.#u)
      jt(c, Zn), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = Jr = [], a = [], s = qa = [];
    for (const c of t)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw Hl(c), this.#_() || this.discard(), u;
      }
    if (at = null, s.length > 0) {
      var o = Mr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Jr = null, qa = null, this.#_()) {
      this.#v(a), this.#v(r);
      for (const [c, u] of this.#f)
        Bl(c, u);
      s.length > 0 && /** @type {unknown} */
      at.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#v(a), this.#v(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Ls = this, Lo(a), Lo(r), Ls = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      at
    );
    if (this.#o === 0 && (this.#s.length === 0 || i !== null) && this.#h(), this.#s.length > 0)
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
  #y(t, r, a) {
    t.f ^= Wt;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (zn | gr)) !== 0, i = l && (o & Wt) !== 0, c = i || (o & hn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Wt : (o & na) !== 0 ? r.push(s) : Ca(s) && ((o & Dn) !== 0 && this.#u.add(s), sa(s));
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
  #b() {
    for (var t = this.#r; t !== null; ) {
      if (!t.is_fork) {
        for (const [r, [, a]] of this.current)
          if (t.current.has(r) && !a)
            return t;
      }
      t = t.#r;
    }
    return null;
  }
  /**
   * @param {Batch} batch
   */
  #x(t) {
    for (const [a, s] of t.current)
      !this.previous.has(a) && t.previous.has(a) && this.previous.set(a, t.previous.get(a)), this.current.set(a, s);
    for (const [a, s] of t.async_deriveds) {
      const o = this.async_deriveds.get(a);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    t.async_deriveds.clear(), this.transfer_effects(t.#c, t.#u);
    const r = (a) => {
      var s = a.reactions;
      if (s !== null && !((a.f & $t) !== 0 && (a.f & (Gt | Zn)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & $t) !== 0)
            r(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (ea | Dn) && !this.async_deriveds.has(l) && (this.#u.delete(l), jt(l, Gt), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#h(), at = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var r = 0; r < t.length; r += 1)
      Il(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== Ut && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Sr) === 0 && (this.current.set(t, [r, a]), Gn?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    at = this;
  }
  deactivate() {
    at = null, Gn = null;
  }
  flush() {
    try {
      cs = !0, at = this, this.#m();
    } finally {
      Co = 0, Os = null, Jr = null, qa = null, cs = !1, at = null, Gn = null, jr.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(_a);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let p = is; p !== null; p = p.#t) {
      var t = p.id < this.id, r = [];
      for (const [v, [g, w]] of this.current) {
        if (p.current.has(v)) {
          var a = (
            /** @type {[any, boolean]} */
            p.current.get(v)[0]
          );
          if (t && g !== a)
            p.current.set(v, [g, w]);
          else
            continue;
        }
        r.push(v);
      }
      if (t)
        for (const [v, g] of this.async_deriveds) {
          const w = p.async_deriveds.get(v);
          w && g.promise.then(w.resolve).catch(w.reject);
        }
      var s = [...p.current.keys()].filter(
        (v) => !/** @type {[any, boolean]} */
        p.current.get(v)[1]
      );
      if (!(!p.#e || s.length === 0)) {
        var o = s.filter((v) => !this.current.has(v));
        if (o.length === 0)
          t && p.discard();
        else if (r.length > 0) {
          if (t)
            for (const v of this.#g)
              p.unskip_effect(v, (g) => {
                (g.f & (Dn | ea)) !== 0 ? p.schedule(g) : p.#v([g]);
              });
          p.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            ql(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...p.current].filter(([v, g]) => {
            const w = this.current.get(v);
            return w ? w[0] !== g[0] || w[1] !== g[1] : !0;
          }).map(([v]) => v);
          if (u.length > 0)
            for (const v of this.#p)
              (v.f & (Mn | hn | Ua)) === 0 && $s(v, u, i) && ((v.f & (ea | Dn)) !== 0 ? (jt(v, Gt), p.schedule(v)) : p.#c.add(v));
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
  increment(t, r) {
    if (this.#o += 1, t) {
      let a = this.#n.get(r) ?? 0;
      this.#n.set(r, a + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, r) {
    if (this.#o -= 1, t) {
      let a = this.#n.get(r) ?? 0;
      a === 1 ? this.#n.delete(r) : this.#n.set(r, a - 1);
    }
    this.#d || (this.#d = !0, Wn(() => {
      this.#d = !1, this.linked && this.flush();
    }));
  }
  /**
   * @param {Set<Effect>} dirty_effects
   * @param {Set<Effect>} maybe_dirty_effects
   */
  transfer_effects(t, r) {
    for (const a of t)
      this.#c.add(a);
    for (const a of r)
      this.#u.add(a);
    t.clear(), r.clear();
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(t) {
    this.#l.add(t);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    this.#a.add(t);
  }
  settled() {
    return (this.#i ??= Sl()).promise;
  }
  static ensure() {
    if (at === null) {
      const t = at = new Mr();
      !cs && !ka && Wn(() => {
        t.#e || t.flush();
      });
    }
    return at;
  }
  apply() {
    {
      Gn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Os = t, t.b?.is_pending && (t.f & (na | rs | El)) !== 0 && (t.f & Kr) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (Jr !== null && r === ot && (ut === null || (ut.f & $t) === 0))
        return;
      if ((a & (gr | zn)) !== 0) {
        if ((a & Wt) === 0)
          return;
        r.f ^= Wt;
      }
    }
    this.#s.push(r);
  }
  #h() {
    if (this.linked) {
      var t = this.#r, r = this.#t;
      t === null ? is = r : t.#t = r, r === null ? Ur = t : r.#r = t, this.linked = !1;
    }
  }
}
function au(e) {
  var t = ka;
  ka = !0;
  try {
    for (var r; ; ) {
      if (Hc(), at === null)
        return (
          /** @type {T} */
          r
        );
      at.flush();
    }
  } finally {
    ka = t;
  }
}
function su() {
  try {
    bc();
  } catch (e) {
    kr(e, Os);
  }
}
let dr = null;
function Lo(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (Mn | hn)) === 0 && Ca(a) && (dr = /* @__PURE__ */ new Set(), sa(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Zl(a), dr?.size > 0)) {
        jr.clear();
        for (const s of dr) {
          if ((s.f & (Mn | hn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            dr.has(l) && (dr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (Mn | hn)) === 0 && sa(c);
          }
        }
        dr.clear();
      }
    }
    dr = null;
  }
}
function ql(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & $t) !== 0 ? ql(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (ea | Dn)) !== 0 && (o & Gt) === 0 && $s(s, t, a) && (jt(s, Gt), eo(
        /** @type {Effect} */
        s
      ));
    }
}
function $s(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (Ya.call(t, s))
        return !0;
      if ((s.f & $t) !== 0 && $s(
        /** @type {Derived} */
        s,
        t,
        r
      ))
        return r.set(
          /** @type {Derived} */
          s,
          !0
        ), !0;
    }
  return r.set(e, !1), !1;
}
function eo(e) {
  at.schedule(e);
}
function Bl(e, t) {
  if (!((e.f & zn) !== 0 && (e.f & Wt) !== 0)) {
    (e.f & Gt) !== 0 ? t.d.push(e) : (e.f & Zn) !== 0 && t.m.push(e), jt(e, Wt);
    for (var r = e.first; r !== null; )
      Bl(r, t), r = r.next;
  }
}
function Hl(e) {
  jt(e, Wt);
  for (var t = e.first; t !== null; )
    Hl(t), t = t.next;
}
let Xa = /* @__PURE__ */ new Set();
const jr = /* @__PURE__ */ new Map();
let Kl = !1;
function Br(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Rl,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function V(e, t) {
  const r = Br(e);
  return ei(r), r;
}
// @__NO_SIDE_EFFECTS__
function ou(e, t = !1, r = !0) {
  const a = Br(e);
  return t || (a.equals = Pl), a;
}
function _(e, t, r = !1) {
  ut !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Xn || (ut.f & Ua) !== 0) && Cl() && (ut.f & ($t | Dn | ea | Ua)) !== 0 && (sr === null || !sr.has(e)) && kc();
  let a = r ? xt(t) : t;
  return aa(e, a, qa);
}
function aa(e, t, r = null) {
  if (!e.equals(t)) {
    jr.set(e, mr ? t : e.v);
    var a = Mr.ensure();
    if (a.capture(e, t), (e.f & $t) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & Gt) !== 0 && Qs(s), Gn === null && Js(s);
    }
    e.wv = ni(), Yl(e, Gt, r), ot !== null && (ot.f & Wt) !== 0 && (ot.f & (zn | gr)) === 0 && (Ln === null ? bu([e]) : Ln.push(e)), !a.is_fork && Xa.size > 0 && !Kl && lu();
  }
  return t;
}
function lu() {
  Kl = !1;
  for (const e of Xa) {
    (e.f & Wt) !== 0 && jt(e, Zn);
    let t;
    try {
      t = Ca(e);
    } catch {
      t = !0;
    }
    t && sa(e);
  }
  Xa.clear();
}
function iu(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return _(e, r), a;
}
function Sa(e) {
  _(e, e.v + 1);
}
function Yl(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & Gt) === 0;
      if (c && jt(l, t), (i & Ua) !== 0)
        Xa.add(
          /** @type {Effect} */
          l
        );
      else if ((i & $t) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Gn?.delete(u), (i & qr) === 0 && (i & jn && (ot === null || (ot.f & Wa) === 0) && (l.f |= qr), Yl(u, Zn, r));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Dn) !== 0 && dr !== null && dr.add(d), r !== null ? r.push(d) : eo(d);
      }
    }
}
function xt(e) {
  if (typeof e != "object" || e === null || Dr in e)
    return e;
  const t = kl(e);
  if (t !== rc && t !== ac)
    return e;
  var r = /* @__PURE__ */ new Map(), a = Vs(e), s = /* @__PURE__ */ V(0), o = Fr, l = (i) => {
    if (Fr === o)
      return i();
    var c = ut, u = Fr;
    Fn(null), Io(o);
    var d = i();
    return Fn(c), Io(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ V(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && yc();
        var d = r.get(c);
        return d === void 0 ? l(() => {
          var p = /* @__PURE__ */ V(u.value);
          return r.set(c, p), p;
        }) : _(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ V(Ut));
            r.set(c, d), Sa(s);
          }
        } else
          _(u, Ut), Sa(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Dr)
          return e;
        var d = r.get(c), p = c in i;
        if (d === void 0 && (!p || $r(i, c)?.writable) && (d = l(() => {
          var g = xt(p ? i[c] : Ut), w = /* @__PURE__ */ V(g);
          return w;
        }), r.set(c, d)), d !== void 0) {
          var v = n(d);
          return v === Ut ? void 0 : v;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = r.get(c);
          d && (u.value = n(d));
        } else if (u === void 0) {
          var p = r.get(c), v = p?.v;
          if (p !== void 0 && v !== Ut)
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
        if (c === Dr)
          return !0;
        var u = r.get(c), d = u !== void 0 && u.v !== Ut || Reflect.has(i, c);
        if (u !== void 0 || ot !== null && (!d || $r(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var v = d ? xt(i[c]) : Ut, g = /* @__PURE__ */ V(v);
            return g;
          }), r.set(c, u));
          var p = n(u);
          if (p === Ut)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var p = r.get(c), v = c in i;
        if (a && c === "length")
          for (var g = u; g < /** @type {Source<number>} */
          p.v; g += 1) {
            var w = r.get(g + "");
            w !== void 0 ? _(w, Ut) : g in i && (w = l(() => /* @__PURE__ */ V(Ut)), r.set(g + "", w));
          }
        if (p === void 0)
          (!v || $r(i, c)?.writable) && (p = l(() => /* @__PURE__ */ V(void 0)), _(p, xt(u)), r.set(c, p));
        else {
          v = p.v !== Ut;
          var x = l(() => xt(u));
          _(p, x);
        }
        var m = Reflect.getOwnPropertyDescriptor(i, c);
        if (m?.set && m.set.call(d, u), !v) {
          if (a && typeof c == "string") {
            var k = (
              /** @type {Source<number>} */
              r.get("length")
            ), S = Number(c);
            Number.isInteger(S) && S >= k.v && _(k, S + 1);
          }
          Sa(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((p) => {
          var v = r.get(p);
          return v === void 0 || v.v !== Ut;
        });
        for (var [u, d] of r)
          d.v !== Ut && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        xc();
      }
    }
  );
}
function Oo(e) {
  try {
    if (e !== null && typeof e == "object" && Dr in e)
      return e[Dr];
  } catch {
  }
  return e;
}
function cu(e, t) {
  return Object.is(Oo(e), Oo(t));
}
var an, Ul, Wl, Gl;
function uu() {
  if (an === void 0) {
    an = window, Ul = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Wl = $r(t, "firstChild").get, Gl = $r(t, "nextSibling").get, Ro(e) && (e[Rs] = void 0, e[Tl] = null, e[Ps] = void 0, e.__e = void 0), Ro(r) && (r[Cs] = void 0);
  }
}
function pr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function fr(e) {
  return (
    /** @type {TemplateNode | null} */
    Wl.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Aa(e) {
  return (
    /** @type {TemplateNode | null} */
    Gl.call(e)
  );
}
function f(e, t) {
  return /* @__PURE__ */ fr(e);
}
function Ve(e, t = !1) {
  {
    var r = /* @__PURE__ */ fr(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Aa(r) : r;
  }
}
function h(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Aa(a);
  return a;
}
function du(e) {
  e.textContent = "";
}
function Xl() {
  return !1;
}
function fu(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function vu(e) {
  ot === null && (ut === null && _c(), mc()), mr && gc();
}
function hu(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function br(e, t) {
  var r = ot;
  r !== null && (r.f & hn) !== 0 && (e |= hn);
  var a = {
    ctx: ln,
    deps: null,
    nodes: null,
    f: e | Gt | jn,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: r,
    b: r && r.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  at?.register_created_effect(a);
  var s = a;
  if ((e & na) !== 0)
    Jr !== null ? Jr.push(a) : Mr.ensure().schedule(a);
  else if (t !== null) {
    try {
      sa(a);
    } catch (l) {
      throw yn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & ua) === 0 && (s = s.first, (e & Dn) !== 0 && (e & Tr) !== 0 && s !== null && (s.f |= Tr));
  }
  if (s !== null && (s.parent = r, r !== null && hu(s, r), ut !== null && (ut.f & $t) !== 0 && (e & gr) === 0)) {
    var o = (
      /** @type {Derived} */
      ut
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function to() {
  return ut !== null && !Xn;
}
function Ra(e) {
  const t = br(rs, null);
  return jt(t, Wt), t.teardown = e, t;
}
function Ct(e) {
  vu();
  var t = (
    /** @type {Effect} */
    ot.f
  ), r = !ut && (t & zn) !== 0 && ln !== null && !ln.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      ln
    );
    (a.e ??= []).push(e);
  } else
    return Vl(e);
}
function Vl(e) {
  return br(na | cc, e);
}
function pu(e) {
  Mr.ensure();
  const t = br(gr | ua, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? zr(t, () => {
      yn(t), a(void 0);
    }) : (yn(t), a(void 0));
  });
}
function da(e) {
  return br(na, e);
}
function gu(e) {
  return br(ea | ua, e);
}
function as(e, t = 0) {
  return br(rs | t, e);
}
function D(e, t = [], r = [], a = []) {
  Qc(a, t, r, (s) => {
    br(rs, () => {
      e(...s.map(n));
    });
  });
}
function Pa(e, t = 0) {
  var r = br(Dn | t, e);
  return r;
}
function Nn(e) {
  return br(zn | ua, e);
}
function Jl(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = mr, a = ut;
    No(!0), Fn(null);
    try {
      t.call(null);
    } finally {
      No(r), Fn(a);
    }
  }
}
function no(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && ir(() => {
      s.abort(Ma);
    });
    var a = r.next;
    (r.f & gr) !== 0 ? r.parent = null : yn(r, t), r = a;
  }
}
function mu(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & zn) === 0 && yn(t), t = r;
  }
}
function yn(e, t = !0) {
  var r = !1;
  (t || (e.f & ic) !== 0) && e.nodes !== null && e.nodes.end !== null && (_u(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= As, no(e, t && !r), Ta(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Jl(e), e.f ^= As, e.f |= Mn;
  var s = e.parent;
  s !== null && s.first !== null && Zl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function _u(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Aa(e);
    e.remove(), e = r;
  }
}
function Zl(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function zr(e, t, r = !0) {
  var a = [];
  Ql(e, a, !0);
  var s = () => {
    r && yn(e), t && t();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of a)
      i.out(l);
  } else
    s();
}
function Ql(e, t, r) {
  if ((e.f & hn) === 0) {
    e.f ^= hn;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && t.push(i);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & gr) === 0) {
        var l = (s.f & Tr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & zn) !== 0 && (e.f & Dn) !== 0;
        Ql(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function Va(e) {
  $l(e, !0);
}
function $l(e, t) {
  if ((e.f & hn) !== 0) {
    e.f ^= hn, (e.f & Wt) === 0 && (jt(e, Gt), Mr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Tr) !== 0 || (r.f & zn) !== 0;
      $l(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function ro(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ Aa(r);
      t.append(r), r = s;
    }
}
let Ba = !1, mr = !1;
function No(e) {
  mr = e;
}
let ut = null, Xn = !1;
function Fn(e) {
  ut = e;
}
let ot = null;
function or(e) {
  ot = e;
}
let sr = null;
function ei(e) {
  ut !== null && (sr ??= /* @__PURE__ */ new Set()).add(e);
}
let wn = null, Tn = 0, Ln = null;
function bu(e) {
  Ln = e;
}
let ti = 1, Nr = 0, Fr = Nr;
function Io(e) {
  Fr = e;
}
function ni() {
  return ++ti;
}
function Ca(e) {
  var t = e.f;
  if ((t & Gt) !== 0)
    return !0;
  if (t & $t && (e.f &= ~qr), (t & Zn) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (Ca(
        /** @type {Derived} */
        o
      ) && zl(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & jn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Gn === null && jt(e, Wt);
  }
  return !1;
}
function ri(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(sr !== null && sr.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & $t) !== 0 ? ri(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? jt(o, Gt) : (o.f & Wt) !== 0 && jt(o, Zn), eo(
        /** @type {Effect} */
        o
      ));
    }
}
function ai(e) {
  var t = wn, r = Tn, a = Ln, s = ut, o = sr, l = ln, i = Xn, c = Fr, u = e.f;
  wn = /** @type {null | Value[]} */
  null, Tn = 0, Ln = null, ut = (u & (zn | gr)) === 0 ? e : null, sr = null, ra(e.ctx), Xn = !1, Fr = ++Nr, e.ac !== null && (ir(() => {
    e.ac.abort(Ma);
  }), e.ac = null);
  try {
    e.f |= Wa;
    var d = (
      /** @type {Function} */
      e.fn
    ), p = d();
    e.f |= Kr;
    var v = e.deps, g = at?.is_fork;
    if (wn !== null) {
      var w;
      if (g || Ta(e, Tn), v !== null && Tn > 0)
        for (v.length = Tn + wn.length, w = 0; w < wn.length; w++)
          v[Tn + w] = wn[w];
      else
        e.deps = v = wn;
      if (to() && (e.f & jn) !== 0)
        for (w = Tn; w < v.length; w++)
          (v[w].reactions ??= []).push(e);
    } else !g && v !== null && Tn < v.length && (Ta(e, Tn), v.length = Tn);
    if (Cl() && Ln !== null && !Xn && v !== null && (e.f & ($t | Zn | Gt)) === 0)
      for (w = 0; w < /** @type {Source[]} */
      Ln.length; w++)
        ri(
          Ln[w],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Nr++, s.deps !== null)
        for (let x = 0; x < r; x += 1)
          s.deps[x].rv = Nr;
      if (t !== null)
        for (const x of t)
          x.rv = Nr;
      Ln !== null && (a === null ? a = Ln : a.push(.../** @type {Source[]} */
      Ln));
    }
    return (e.f & Sr) !== 0 && (e.f ^= Sr), p;
  } catch (x) {
    return Ol(x);
  } finally {
    e.f ^= Wa, wn = t, Tn = r, Ln = a, ut = s, sr = o, ra(l), Xn = i, Fr = c;
  }
}
function wu(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = ec.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & $t) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (wn === null || !Ya.call(wn, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & jn) !== 0 && (o.f ^= jn, o.f &= ~qr), o.v !== Ut && Js(o), o.ac !== null && ir(() => {
      o.ac.abort(Ma), o.ac = null, jt(o, Gt);
    }), nu(o), Ta(o, 0);
  }
}
function Ta(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      wu(e, r[a]);
}
function sa(e) {
  var t = e.f;
  if ((t & Mn) === 0) {
    jt(e, Wt);
    var r = ot, a = Ba;
    ot = e, Ba = (t & (zn | gr)) === 0;
    try {
      (t & (Dn | El)) !== 0 ? mu(e) : no(e), Jl(e);
      var s = ai(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = ti;
      var o;
    } finally {
      Ba = a, ot = r;
    }
  }
}
async function Ar() {
  await Promise.resolve(), au();
}
function n(e) {
  var t = e.f, r = (t & $t) !== 0;
  if (ut !== null && !Xn) {
    var a = ot !== null && (ot.f & Mn) !== 0;
    if (!a && (sr === null || !sr.has(e))) {
      var s = ut.deps;
      if ((ut.f & Wa) !== 0)
        e.rv < Nr && (e.rv = Nr, wn === null && s !== null && s[Tn] === e ? Tn++ : wn === null ? wn = [e] : wn.push(e));
      else {
        ut.deps ??= [], Ya.call(ut.deps, e) || ut.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [ut] : Ya.call(o, ut) || o.push(ut);
      }
    }
  }
  if (mr && jr.has(e))
    return jr.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (mr) {
      var i = l.v;
      return ((l.f & Wt) === 0 && l.reactions !== null || oi(l)) && (i = Qs(l)), jr.set(l, i), i;
    }
    var c = (l.f & jn) === 0 && !Xn && ut !== null && (Ba || (ut.f & jn) !== 0), u = (l.f & Kr) === 0;
    Ca(l) && (c && (l.f |= jn), zl(l)), c && !u && (Fl(l), si(l));
  }
  if (Gn?.has(e))
    return Gn.get(e);
  if ((e.f & Sr) !== 0)
    throw e.v;
  return e.v;
}
function si(e) {
  if (e.f |= jn, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & $t) !== 0 && (t.f & jn) === 0 && (Fl(
        /** @type {Derived} */
        t
      ), si(
        /** @type {Derived} */
        t
      ));
}
function oi(e) {
  if (e.v === Ut) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (jr.has(t) || (t.f & $t) !== 0 && oi(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function on(e) {
  var t = Xn;
  try {
    return Xn = !0, e();
  } finally {
    Xn = t;
  }
}
const yu = ["touchstart", "touchmove"];
function xu(e) {
  return yu.includes(e);
}
const ba = Symbol("events"), li = /* @__PURE__ */ new Set(), Ns = /* @__PURE__ */ new Set();
function ku(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || Is.call(t, o), !o.cancelBubble)
      return ir(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Wn(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function _t(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = ku(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Ra(() => {
    t.removeEventListener(e, l, o);
  });
}
function Q(e, t, r) {
  (t[ba] ??= {})[e] = r;
}
function Rt(e) {
  for (var t = 0; t < e.length; t++)
    li.add(e[t]);
  for (var r of Ns)
    r(e);
}
let Do = null;
function Is(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  Do = e;
  var l = 0, i = Do === e && e[ba];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[ba] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    tc(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = ut, p = ot;
    Fn(null), or(null);
    try {
      for (var v, g = []; o !== null && o !== t; ) {
        try {
          var w = o[ba]?.[a];
          w != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && w.call(o, e);
        } catch (x) {
          v ? g.push(x) : v = x;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (v) {
        for (let x of g)
          queueMicrotask(() => {
            throw x;
          });
        throw v;
      }
    } finally {
      e[ba] = t, delete e.currentTarget, Fn(d), or(p);
    }
  }
}
const Su = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Eu(e) {
  return (
    /** @type {string} */
    Su?.createHTML(e) ?? e
  );
}
function ii(e) {
  var t = fu("template");
  return t.innerHTML = Eu(e.replaceAll("<!>", "<!---->")), t.content;
}
function oa(e, t) {
  var r = (
    /** @type {Effect} */
    ot
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function P(e, t) {
  var r = (t & Al) !== 0, a = (t & Dc) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = ii(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ fr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || Ul ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ fr(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      oa(i, c);
    } else
      oa(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Tu(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & Al) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        ii(o)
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
      oa(d, p);
    } else
      oa(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Rn(e, t) {
  return /* @__PURE__ */ Tu(e, t, "svg");
}
function Zt(e = "") {
  {
    var t = pr(e + "");
    return oa(t, t), t;
  }
}
function Vn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = pr();
  return e.append(t, r), oa(t, r), e;
}
function y(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let Ds = !0;
function L(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[Cs] ??= e.nodeValue) && (e[Cs] = r, e.nodeValue = `${r}`);
}
function Mu(e, t) {
  return Au(e, t);
}
const Na = /* @__PURE__ */ new Map();
function Au(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  uu();
  var c = void 0, u = pu(() => {
    var d = r ?? t.appendChild(pr());
    Jc(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        bt({});
        var w = (
          /** @type {ComponentContext} */
          ln
        );
        o && (w.c = o), s && (a.$$events = s), Ds = l, c = e(g, a) || {}, Ds = !0, wt();
      },
      i
    );
    var p = /* @__PURE__ */ new Set(), v = (g) => {
      for (var w = 0; w < g.length; w++) {
        var x = g[w];
        if (!p.has(x)) {
          p.add(x);
          var m = xu(x);
          for (const A of [t, document]) {
            var k = Na.get(A);
            k === void 0 && (k = /* @__PURE__ */ new Map(), Na.set(A, k));
            var S = k.get(x);
            S === void 0 ? (A.addEventListener(x, Is, { passive: m }), k.set(x, 1)) : k.set(x, S + 1);
          }
        }
      }
    };
    return v(ns(li)), Ns.add(v), () => {
      for (var g of p)
        for (const m of [t, document]) {
          var w = (
            /** @type {Map<string, number>} */
            Na.get(m)
          ), x = (
            /** @type {number} */
            w.get(g)
          );
          --x == 0 ? (m.removeEventListener(g, Is), w.delete(g), w.size === 0 && Na.delete(m)) : w.set(g, x);
        }
      Ns.delete(v), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return Ru.set(c, u), c;
}
let Ru = /* @__PURE__ */ new WeakMap();
class ao {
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
  #r = /* @__PURE__ */ new Map();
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
  #a = !0;
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, r = !0) {
    this.anchor = t, this.#a = r;
  }
  /**
   * @param {Batch} batch
   */
  #o = (t) => {
    if (this.#e.has(t)) {
      var r = (
        /** @type {Key} */
        this.#e.get(t)
      ), a = this.#r.get(r);
      if (a)
        Va(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (Va(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (yn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#r) {
        if (o === r || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            ro(l, u), u.append(pr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            yn(l);
          this.#l.delete(o), this.#r.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), zr(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #n = (t) => {
    this.#e.delete(t);
    const r = Array.from(this.#e.values());
    for (const [a, s] of this.#t)
      r.includes(a) || (yn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      at
    ), s = Xl();
    if (r && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = pr();
        o.append(l), this.#t.set(t, {
          effect: Nn(() => r(l)),
          fragment: o
        });
      } else
        this.#r.set(
          t,
          Nn(() => r(this.anchor))
        );
    if (this.#e.set(a, t), s) {
      for (const [i, c] of this.#r)
        i === t ? a.unskip_effect(c) : a.skip_effect(c);
      for (const [i, c] of this.#t)
        i === t ? a.unskip_effect(c.effect) : a.skip_effect(c.effect);
      a.oncommit(this.#o), a.ondiscard(this.#n);
    } else
      this.#o(a);
  }
}
function X(e, t, r = !1) {
  var a = new ao(e), s = r ? Tr : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  Pa(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Pu = Symbol("NaN");
function js(e, t, r) {
  var a = new ao(e);
  Pa(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Pu), a.ensure(s, r);
  });
}
function Un(e, t) {
  return t;
}
function Cu(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let p = t[i];
    zr(
      p,
      () => {
        if (o) {
          if (o.pending.delete(p), o.done.add(p), o.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            zs(e, ns(o.done)), v.delete(o), v.size === 0 && (e.outrogroups = null);
          }
        } else
          l -= 1;
      },
      !1
    );
  }
  if (l === 0) {
    var c = a.length === 0 && r !== null;
    if (c) {
      var u = (
        /** @type {Element} */
        r
      ), d = (
        /** @type {Element} */
        u.parentNode
      );
      du(d), d.append(u), e.items.clear();
    }
    zs(e, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function zs(e, t, r = !0) {
  var a;
  if (e.pending.size > 0) {
    a = /* @__PURE__ */ new Set();
    for (const l of e.pending.values())
      for (const i of l)
        a.add(
          /** @type {EachItem} */
          e.items.get(i).e
        );
  }
  for (var s = 0; s < t.length; s++) {
    var o = t[s];
    if (a?.has(o)) {
      o.f |= ar;
      const l = document.createDocumentFragment();
      ro(o, l);
    } else
      yn(t[s], r);
  }
}
var jo;
function ct(e, t, r, a, s, o = null) {
  var l = e, i = /* @__PURE__ */ new Map(), c = (t & Ml) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(pr());
  }
  var d = null, p = /* @__PURE__ */ Zs(() => {
    var A = r();
    return (
      /** @type {V[]} */
      Vs(A) ? A : A == null ? [] : ns(A)
    );
  }), v, g = /* @__PURE__ */ new Map(), w = !0;
  function x(A) {
    (S.effect.f & Mn) === 0 && (S.pending.delete(A), S.fallback = d, Lu(S, v, l, t, a), d !== null && (v.length === 0 ? (d.f & ar) === 0 ? Va(d) : (d.f ^= ar, wa(d, null, l)) : zr(d, () => {
      d = null;
    })));
  }
  function m(A) {
    S.pending.delete(A);
  }
  var k = Pa(() => {
    v = /** @type {V[]} */
    n(p);
    for (var A = v.length, R = /* @__PURE__ */ new Set(), M = (
      /** @type {Batch} */
      at
    ), C = Xl(), K = 0; K < A; K += 1) {
      var I = v[K], z = a(I, K), B = w ? null : i.get(z);
      B ? (B.v && aa(B.v, I), B.i && aa(B.i, K), C && M.unskip_effect(B.e)) : (B = Ou(
        i,
        w ? l : jo ??= pr(),
        I,
        z,
        K,
        s,
        t,
        r
      ), w || (B.e.f |= ar), i.set(z, B)), R.add(z);
    }
    if (A === 0 && o && !d && (w ? d = Nn(() => o(l)) : (d = Nn(() => o(jo ??= pr())), d.f |= ar)), A > R.size && pc(), !w)
      if (g.set(M, R), C) {
        for (const [G, N] of i)
          R.has(G) || M.skip_effect(N.e);
        M.oncommit(x), M.ondiscard(m);
      } else
        x(M);
    n(p);
  }), S = { effect: k, items: i, pending: g, outrogroups: null, fallback: d };
  w = !1;
}
function pa(e) {
  for (; e !== null && (e.f & zn) === 0; )
    e = e.next;
  return e;
}
function Lu(e, t, r, a, s) {
  var o = (a & Mc) !== 0, l = t.length, i = e.items, c = pa(e.effect.first), u, d = null, p, v = [], g = [], w, x, m, k;
  if (o)
    for (k = 0; k < l; k += 1)
      w = t[k], x = s(w, k), m = /** @type {EachItem} */
      i.get(x).e, (m.f & ar) === 0 && (m.nodes?.a?.measure(), (p ??= /* @__PURE__ */ new Set()).add(m));
  for (k = 0; k < l; k += 1) {
    if (w = t[k], x = s(w, k), m = /** @type {EachItem} */
    i.get(x).e, e.outrogroups !== null)
      for (const B of e.outrogroups)
        B.pending.delete(m), B.done.delete(m);
    if ((m.f & hn) !== 0 && (Va(m), o && (m.nodes?.a?.unfix(), (p ??= /* @__PURE__ */ new Set()).delete(m))), (m.f & ar) !== 0)
      if (m.f ^= ar, m === c)
        wa(m, null, r);
      else {
        var S = d ? d.next : c;
        m === e.effect.last && (e.effect.last = m.prev), m.prev && (m.prev.next = m.next), m.next && (m.next.prev = m.prev), xr(e, d, m), xr(e, m, S), wa(m, S, r), d = m, v = [], g = [], c = pa(d.next);
        continue;
      }
    if (m !== c) {
      if (u !== void 0 && u.has(m)) {
        if (v.length < g.length) {
          var A = g[0], R;
          d = A.prev;
          var M = v[0], C = v[v.length - 1];
          for (R = 0; R < v.length; R += 1)
            wa(v[R], A, r);
          for (R = 0; R < g.length; R += 1)
            u.delete(g[R]);
          xr(e, M.prev, C.next), xr(e, d, M), xr(e, C, A), c = A, d = C, k -= 1, v = [], g = [];
        } else
          u.delete(m), wa(m, c, r), xr(e, m.prev, m.next), xr(e, m, d === null ? e.effect.first : d.next), xr(e, d, m), d = m;
        continue;
      }
      for (v = [], g = []; c !== null && c !== m; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = pa(c.next);
      if (c === null)
        continue;
    }
    (m.f & ar) === 0 && v.push(m), d = m, c = pa(m.next);
  }
  if (e.outrogroups !== null) {
    for (const B of e.outrogroups)
      B.pending.size === 0 && (zs(e, ns(B.done)), e.outrogroups?.delete(B));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var K = [];
    if (u !== void 0)
      for (m of u)
        (m.f & hn) === 0 && K.push(m);
    for (; c !== null; )
      (c.f & hn) === 0 && c !== e.fallback && K.push(c), c = pa(c.next);
    var I = K.length;
    if (I > 0) {
      var z = (a & Ml) !== 0 && l === 0 ? r : null;
      if (o) {
        for (k = 0; k < I; k += 1)
          K[k].nodes?.a?.measure();
        for (k = 0; k < I; k += 1)
          K[k].nodes?.a?.fix();
      }
      Cu(e, K, z);
    }
  }
  o && Wn(() => {
    if (p !== void 0)
      for (m of p)
        m.nodes?.a?.apply();
  });
}
function Ou(e, t, r, a, s, o, l, i) {
  var c = (l & Ec) !== 0 ? (l & Ac) === 0 ? /* @__PURE__ */ ou(r, !1, !1) : Br(r) : null, u = (l & Tc) !== 0 ? Br(s) : null;
  return {
    v: c,
    i: u,
    e: Nn(() => (o(t, c ?? r, u ?? s, i), () => {
      e.delete(a);
    }))
  };
}
function wa(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & ar) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Aa(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function xr(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function ss(e, t, ...r) {
  var a = new ao(e);
  Pa(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Tr);
}
const Nu = () => performance.now(), vr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => Nu(),
  tasks: /* @__PURE__ */ new Set()
};
function ci() {
  const e = vr.now();
  vr.tasks.forEach((t) => {
    t.c(e) || (vr.tasks.delete(t), t.f());
  }), vr.tasks.size !== 0 && vr.tick(ci);
}
function Iu(e) {
  let t;
  return vr.tasks.size === 0 && vr.tick(ci), {
    promise: new Promise((r) => {
      vr.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      vr.tasks.delete(t);
    }
  };
}
function Ia(e, t) {
  ir(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function Du(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function zo(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = Du(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const ju = (e) => e;
function zu(e, t, r) {
  var a = (
    /** @type {Effect} */
    ot
  ), s = (
    /** @type {EffectNodes} */
    a.nodes
  ), o, l, i, c = null;
  s.a ??= {
    element: e,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = t()(this.element, { from: o, to: l }, r?.());
        i = Ja(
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
      if (!e.getAnimations().length) {
        var { position: u, width: d, height: p } = getComputedStyle(e);
        if (u !== "absolute" && u !== "fixed") {
          var v = (
            /** @type {HTMLElement | SVGElement} */
            e.style
          );
          c = {
            position: v.position,
            width: v.width,
            height: v.height,
            transform: v.transform
          }, v.position = "absolute", v.width = d, v.height = p;
          var g = e.getBoundingClientRect();
          if (o.left !== g.left || o.top !== g.top) {
            var w = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
            v.transform = v.transform ? `${v.transform} ${w}` : w;
          }
        }
      }
    },
    unfix() {
      if (c) {
        var u = (
          /** @type {HTMLElement | SVGElement} */
          e.style
        );
        u.position = c.position, u.width = c.width, u.height = c.height, u.transform = c.transform;
      }
    }
  }, s.a.element = e;
}
function lr(e, t, r, a) {
  var s = (e & Oc) !== 0, o = (e & Nc) !== 0, l = s && o, i = (e & Ic) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, p = t.style.overflow, v, g;
  function w() {
    return ir(() => u ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var x = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || v?.abort(), v = Ja(
        t,
        w(),
        g,
        1,
        () => {
          Ia(t, "introstart");
        },
        () => {
          Ia(t, "introend"), v?.abort(), v = u = void 0, t.style.overflow = p;
        }
      );
    },
    out(A) {
      if (!o) {
        A?.(), u = void 0;
        return;
      }
      t.inert = !0, g = Ja(
        t,
        w(),
        v,
        0,
        () => {
          Ia(t, "outrostart");
        },
        () => {
          Ia(t, "outroend"), A?.();
        }
      );
    },
    stop: () => {
      v?.abort(), g?.abort();
    }
  }, m = (
    /** @type {Effect & { nodes: EffectNodes }} */
    ot
  );
  if ((m.nodes.t ??= []).push(x), s && Ds) {
    var k = i;
    if (!k) {
      for (var S = (
        /** @type {Effect | null} */
        m.parent
      ); S && (S.f & Tr) !== 0; )
        for (; (S = S.parent) && (S.f & Dn) === 0; )
          ;
      k = !S || (S.f & Kr) !== 0;
    }
    k && da(() => {
      on(() => x.in());
    });
  }
}
function Ja(e, t, r, a, s, o) {
  var l = a === 1;
  if (sc(t)) {
    var i, c = !1;
    return Wn(() => {
      if (!c) {
        var k = t({ direction: l ? "in" : "out" });
        i = Ja(e, k, r, a, s, o);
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
  if (r?.deactivate(), !t?.duration && !t?.delay)
    return s(), o(), {
      abort: vn,
      deactivate: vn,
      reset: vn,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: p, easing: v = ju } = t;
  var g = [];
  if (l && r === void 0 && (p && p(0, 1), d)) {
    var w = zo(d(0, 1));
    g.push(w, w);
  }
  var x = () => 1 - a, m = e.animate(g, { duration: u, fill: "forwards" });
  return m.onfinish = () => {
    m.cancel(), s();
    var k = r?.t() ?? 1 - a;
    r?.abort();
    var S = a - k, A = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), R = [];
    if (A > 0) {
      var M = !1;
      if (d)
        for (var C = Math.ceil(A / 16.666666666666668), K = 0; K <= C; K += 1) {
          var I = k + S * v(K / C), z = zo(d(I, 1 - I));
          R.push(z), M ||= z.overflow === "hidden";
        }
      M && (e.style.overflow = "hidden"), x = () => {
        var B = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          m.currentTime
        );
        return k + S * v(B / A);
      }, p && Iu(() => {
        if (m.playState !== "running") return !1;
        var B = x();
        return p(B, 1 - B), !0;
      });
    }
    m = e.animate(R, { duration: A, fill: "forwards" }), m.onfinish = () => {
      x = () => a, p?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      m && (m.cancel(), m.effect = null, m.onfinish = vn);
    },
    deactivate: () => {
      o = vn;
    },
    reset: () => {
      a === 0 && p?.(1, 0);
    },
    t: () => x()
  };
}
function Bt(e, t, r) {
  da(() => {
    var a = on(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function ui(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = ui(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function Fu() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = ui(e)) && (a && (a += " "), a += t);
  return a;
}
function so(e) {
  return typeof e == "object" ? Fu(e) : e ?? "";
}
const Fo = [...` 	
\r\f \v\uFEFF`];
function qu(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Fo.includes(a[l - 1])) && (i === a.length || Fo.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function qo(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function Bu(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += qo(a)), s && (r += qo(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function Ie(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[Rs]
  );
  if (l !== r || l === void 0) {
    var i = qu(r, a, o);
    i == null ? e.removeAttribute("class") : t ? e.className = i : e.setAttribute("class", i), e[Rs] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && e.classList.toggle(c, u);
    }
  return o;
}
function us(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function Lt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[Ps]
  );
  if (s !== t) {
    var o = Bu(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[Ps] = t;
  } else a && (Array.isArray(a) ? (us(e, r?.[0], a[0]), us(e, r?.[1], a[1], "important")) : us(e, r, a));
  return a;
}
function ya(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!Vs(t))
      return Fc();
    for (var a of e.options)
      a.selected = t.includes(Bo(a));
    return;
  }
  for (a of e.options) {
    var s = Bo(a);
    if (cu(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Da(e) {
  var t = new MutationObserver(() => {
    "__value" in e && ya(e, e.__value);
  });
  t.observe(e, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), Ra(() => {
    t.disconnect();
  });
}
function Bo(e) {
  return "__value" in e ? e.__value : e.value;
}
const Hu = Symbol("is custom element"), Ku = Symbol("is html"), Yu = fc ? "progress" : "PROGRESS";
function Vr(e, t) {
  var r = oo(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Yu) || (e.value = t ?? "");
}
function Uu(e, t) {
  var r = oo(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function ge(e, t, r, a) {
  var s = oo(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[dc] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && Wu(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function oo(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Tl] ??= {
      [Hu]: e.nodeName.includes("-"),
      [Ku]: e.namespaceURI === jc
    }
  );
}
var Ho = /* @__PURE__ */ new Map();
function Wu(e) {
  var t = e.getAttribute("is") || e.nodeName, r = Ho.get(t);
  if (r) return r;
  Ho.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = nc(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = kl(s);
  }
  return r;
}
function di(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  Gc(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = ds(e) ? fs(o) : o, r(o), at !== null && a.add(at), await Ar(), o !== (o = t())) {
      var l = e.selectionStart, i = e.selectionEnd, c = e.value.length;
      if (e.value = o ?? "", i !== null) {
        var u = e.value.length;
        l === i && i === c && u > c ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = l, e.selectionEnd = Math.min(i, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  on(t) == null && e.value && (r(ds(e) ? fs(e.value) : e.value), at !== null && a.add(at)), as(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        at
      );
      if (a.has(o))
        return;
    }
    ds(e) && s === fs(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function ds(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function fs(e) {
  return e === "" ? null : +e;
}
class lo {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #r;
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
  observe(t, r) {
    var a = this.#e.get(t) || /* @__PURE__ */ new Set();
    return a.add(r), this.#e.set(t, a), this.#l().observe(t, this.#t), () => {
      var s = this.#e.get(t);
      s.delete(r), s.size === 0 && (this.#e.delete(t), this.#r.unobserve(t));
    };
  }
  #l() {
    return this.#r ?? (this.#r = new ResizeObserver(
      /** @param {any} entries */
      (t) => {
        for (var r of t) {
          lo.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var Gu = /* @__PURE__ */ new lo({
  box: "border-box"
});
function Hr(e, t, r) {
  var a = Gu.observe(e, () => r(e[t]));
  da(() => (on(() => r(e[t])), a));
}
function vs(e, t) {
  return e === t || e?.[Dr] === t;
}
function pn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    ln.r
  ), o = (
    /** @type {Effect} */
    ot
  );
  return da(() => {
    var l, i;
    return as(() => {
      l = i, i = [], on(() => {
        vs(r(...i), e) || (t(e, ...i), l && vs(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & As; )
        c = c.parent;
      const u = () => {
        i && vs(r(...i), e) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function Xu(e, t, r = t) {
  var a = e === "x", s = () => ir(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  as(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), da(s), Ra(() => {
    removeEventListener("scroll", s);
  });
}
function fi(e, t) {
  Wc(window, ["resize"], () => ir(() => t(window[e])));
}
function ae(e, t, r, a) {
  var s = !0, o = (r & Cc) !== 0, l = (r & Lc) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ Ea(
    /** @type {() => V} */
    a
  ), n(u)) : (c && (c = !1, i = l ? on(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let p;
  if (o) {
    var v = Dr in e || uc in e;
    p = $r(e, t)?.set ?? (v && t in e ? (R) => e[t] = R : void 0);
  }
  var g, w = !1;
  o ? [g, w] = Yc(() => (
    /** @type {V} */
    e[t]
  )) : g = /** @type {V} */
  e[t], g === void 0 && a !== void 0 && (g = d(), p && (wc(), p(g)));
  var x;
  if (x = () => {
    var R = (
      /** @type {V} */
      e[t]
    );
    return R === void 0 ? d() : (c = !0, R);
  }, (r & Pc) === 0)
    return x;
  if (p) {
    var m = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(R, M) {
        return arguments.length > 0 ? ((!M || m || w) && p(M ? x() : R), R) : x();
      })
    );
  }
  var k = !1, S = ((r & Rc) !== 0 ? Ea : Zs)(() => (k = !1, x()));
  o && n(S);
  var A = (
    /** @type {Effect} */
    ot
  );
  return (
    /** @type {() => V} */
    (function(R, M) {
      if (arguments.length > 0) {
        const C = M ? n(S) : o ? xt(R) : R;
        return _(S, C), k = !0, i !== void 0 && (i = C), R;
      }
      return mr && k || (A.f & Mn) !== 0 ? S.v : n(S);
    })
  );
}
function xn(e) {
  ln === null && vc(), Ct(() => {
    const t = on(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const Vu = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Vu);
function Ju(e) {
  const t = new URLSearchParams();
  for (const [a, s] of Object.entries(e))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) t.append(a, String(o));
      else
        t.set(a, String(s));
  const r = t.toString();
  return r ? "?" + r : "";
}
async function rr(e, t = {}) {
  const r = await fetch(e + Ju(t));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Rr(e, t) {
  const r = await fetch(e, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(t)
  });
  if (r.status === 204) return null;
  const a = await r.json().catch(() => ({}));
  if (!r.ok)
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  return a;
}
function Ko(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const Nt = {
  // --- reads
  photos: (e) => rr("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => rr("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => rr("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => rr("/api/triage/counts", { ...Ko(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => rr("/api/triage/files"),
  screen: (e, t = {}) => rr("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => rr("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => rr("/api/triage/page", { ...Ko(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => rr("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Rr("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Rr("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Rr("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Rr("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Rr("/api/stack", e),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => Rr("/api/reveal", { id: e }),
  revealOrigin: (e) => Rr("/api/reveal", { origin: e }),
  // Enqueue the snapshot-and-rebuild job. 202 is "started" and 409 is "already
  // running" or "this server may not"; all three carry the same status
  // document, so this returns the body rather than throwing and the popup reads
  // `state` and `error` off it. Anything else is a real failure and throws.
  rebuild: async () => {
    const e = await fetch("/api/triage/rebuild", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }), t = await e.json().catch(() => ({}));
    if (e.status !== 202 && e.status !== 409)
      throw new Error(`/api/triage/rebuild ${e.status}`);
    return t;
  },
  rebuildStatus: () => rr("/api/triage/rebuild")
};
function Zu() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Qu(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const Yo = ["B", "KB", "MB", "GB", "TB"];
function An(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < Yo.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Yo[r]}`;
}
function st(e) {
  return (Number(e) || 0).toLocaleString();
}
function Er(e, t = "long") {
  const [r, a, s] = e.split("-").map(Number);
  return new Date(r, a - 1, s).toLocaleDateString(void 0, {
    weekday: t === "long" ? "long" : "short",
    day: "numeric",
    month: t === "long" ? "long" : "short",
    year: "numeric"
  });
}
const vi = new Intl.DateTimeFormat(void 0, { month: "long" }), $u = new Intl.DateTimeFormat(void 0, { month: "short" }), ed = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), td = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function hi(e) {
  const [t, r, a] = e.split("-").map(Number);
  return new Date(t, r - 1, a);
}
function nd(e) {
  return e ? { name: vi.format(hi(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function rd(e, t, r) {
  if (!e) return [["No date", ""]];
  const a = hi(e), s = e.slice(0, 4), o = ed.format(a), l = td.format(a);
  return t && r >= 186 ? [[(r >= 224 ? vi : $u).format(a), s], [String(a.getDate()), l]] : r < 134 ? [[o, ""]] : [[o, t ? s : l]];
}
const pi = "photos.days";
function ad() {
  return localStorage.getItem(pi) !== "off";
}
function sd(e) {
  return localStorage.setItem(pi, e ? "on" : "off"), e;
}
async function ur(e, t) {
  let r;
  try {
    r = await fetch(`/api/import${e}`, t === void 0 ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(t)
    });
  } catch {
    throw new Error("The photo library is not answering. Is it still running?");
  }
  const a = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(a.error ?? `Something went wrong (${r.status}).`);
  return a;
}
const Uo = 2e3, On = {
  status: () => ur(""),
  drives: () => ur("/drives"),
  shots: () => ur("/shots"),
  pick: () => ur("/pick", {}),
  scan: (e) => ur("/scan", e === void 0 ? {} : { source: e }),
  add: () => ur("/add", {}),
  stop: () => ur("/stop", {}),
  drop: () => ur("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += Uo)
      await ur("/choose", { [e]: t.slice(r, r + Uo) });
  }
}, Fs = (e) => `/api/import/t/${e.s}.webp`, od = (e) => `/api/import/p/${e.s}.webp`, ld = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Za = (e) => ld[e.hint], gi = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", qs = (e) => e ? Er(e) : "No reliable date";
function id(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function os(e, t = 46) {
  if (e.length <= t) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= t; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const Bs = (e, t, r = t + "s") => `${st(e)} ${e === 1 ? t : r}`, Hs = (e, t) => [e && Bs(e, "photo"), t && Bs(t, "video")].filter(Boolean).join(" and "), Ks = "http://www.w3.org/2000/svg", Lr = {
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
}, hr = {
  ...Lr,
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
}, cd = [
  { dark: "tint", light: "tintLight", base: Lr },
  { dark: "sheet", light: "sheetLight", base: hr },
  { dark: "control", light: "controlLight", base: hr },
  { dark: "ink", light: "inkLight", base: hr },
  { dark: "tally", light: "tallyLight", base: hr },
  { dark: "tallyInk", light: "tallyInkLight", base: hr }
], Ys = /* @__PURE__ */ new Set();
let Yn = { ...hr };
function ud() {
  return Yn;
}
function hs(e) {
  Yn = vd(e), io();
  for (const t of Ys) t(Yn);
  return Yn;
}
function dd(e) {
  return Ys.add(e), () => Ys.delete(e);
}
function xa(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function fd(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: Qt(xa(e.r, t.r), 0, 255),
    g: Qt(xa(e.g, t.g), 0, 255),
    b: Qt(xa(e.b, t.b), 0, 255),
    a: Qt(xa(e.a, t.a), 0, 1)
  };
}
function vd(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(hr))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = fd(t[a], s) : r[a] = xa(t[a], s);
  return r;
}
function Cn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${Dt(a, 3)})`;
}
function Dt(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function Wo(e, t) {
  const r = 0.4 + Qt(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - Qt(t, 0, 100) / 100) };
}
function Go(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? Qt(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return Qt(o ** (0.1 + Qt(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const hd = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function pd(e, t, r) {
  const a = Qt(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const w = g / u * (Math.PI / 2);
    d.push([l * Math.cos(w) ** (2 / a), l * Math.sin(w) ** (2 / a)]);
  }
  const p = [], v = (g, w, x, m) => {
    let k = Math.atan2(g, -w);
    k < 0 && (k += Math.PI * 2);
    let S = Math.atan2(m, x);
    S < 0 && (S += Math.PI * 2);
    const A = Dt(Go(S, r), 3);
    p.push(`rgba(255, 255, 255, ${A}) ${Dt(k / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [g, w, x] of hd)
    for (let m = 0; m <= u; m++) {
      const [k, S] = d[x ? u - m : m];
      v(g * (i + k), w * (c + S), g * k ** (a - 1), -w * S ** (a - 1));
    }
  return p.push(`rgba(255, 255, 255, ${Dt(Go(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${p.join(", ")})`;
}
function io() {
  const e = Yn, t = document.documentElement.style, r = Wo(e.refFresnelRange, e.refFresnelHardness), a = Wo(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Dt(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Dt(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Cn(e.tint)), t.setProperty("--glass-tint-light", Cn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Cn(e.sheet)), t.setProperty("--glass-tint-sheet-light", Cn(e.sheetLight)), t.setProperty("--glass-ctl-dark", Cn(e.control)), t.setProperty("--glass-ctl-light", Cn(e.controlLight)), t.setProperty("--glass-text-dark", Cn(e.ink)), t.setProperty("--glass-text-light", Cn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Cn(e.tally)), t.setProperty("--glass-tint-tally-light", Cn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Cn(e.tallyInk)), t.setProperty("--glass-text-tally-light", Cn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Dt(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Dt(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Dt(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Dt(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Dt(e.shadowX)}px ${Dt(-e.shadowY)}px ${Dt(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Dt(Qt(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Dt(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Dt(Math.log2(Qt(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Dt(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${Dt(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Dt(Qt(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Dt(a.width)}px`), t.setProperty("--glass-glare-blur", `${Dt(a.blur)}px`);
}
function Qt(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function gd(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, i = Math.abs(t) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const md = 0.75;
function _d(e, t, r) {
  const a = e / 2, s = t / 2, o = Qt(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (v, g) => gd(v - a, g - s, a, s, l, o), d = 256, p = new Float32Array(d + 1);
  for (let v = 0; v <= d; v++) {
    const g = 1 - v / d, w = Math.asin(Qt(g * g, 0, 1)), x = Math.asin(Qt(Math.sin(w) / c, 0, 1));
    p[v] = Math.tan(w - x) * i;
  }
  return (v, g) => {
    const w = Math.max(-u(v, g), md);
    if (w >= i) return null;
    const x = p[Math.round(w / i * d)];
    if (x === 0) return null;
    const m = 0.75, k = u(v + m, g) - u(v - m, g), S = u(v, g + m) - u(v, g - m), A = Math.hypot(k, S);
    if (A === 0) return null;
    const R = -x / A;
    return { dx: k * R, dy: S * R };
  };
}
function bd(e, t, r, a) {
  const s = Math.round(e * r), o = Math.round(t * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, p = new Float32Array(d), v = new Float32Array(d);
  let g = 0;
  for (let x = 0; x < o; x++)
    for (let m = 0; m < s; m++) {
      const k = a((m + 0.5) / r, (x + 0.5) / r);
      if (!k) continue;
      const S = x * s + m;
      p[S] = k.dx, v[S] = k.dy;
      const A = Math.hypot(k.dx, k.dy);
      A > g && (g = A);
    }
  const w = g > 0 ? 127 / g : 0;
  for (let x = 0; x < d; x++) {
    const m = x * 4;
    u[m] = 128 + Qt(Math.round(p[x] * w), -127, 127), u[m + 1] = 128 + Qt(Math.round(v[x] * w), -127, 127), u[m + 2] = 128, u[m + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const ps = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function gs(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Dt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const wd = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let Wr = null, yd = 0;
function xd() {
  if (Wr) return Wr;
  const e = document.createElementNS(Ks, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), Wr = document.createElementNS(Ks, "defs"), e.appendChild(Wr), document.body.appendChild(e), Wr.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${wd}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, Wr;
}
function Ht(e) {
  const t = `glass-refract-${++yd}`, r = document.createElementNS(Ks, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), xd().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function p() {
    e.style.setProperty("--glass-pre", Yn.blurEdge ? "" : d), e.style.setProperty("--glass-post", Yn.blurEdge ? d : "");
  }
  function v() {
    const R = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return R.endsWith("px") ? { ...Yn, shapeRadius: Number.parseFloat(R) } : Yn;
  }
  function g() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", pd(a, s, v()));
  }
  function w() {
    if (a < 2 || s < 2) return;
    const R = v(), M = bd(a, s, o, _d(a, s, R)), C = R.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${M.url}" result="map"/>` + gs(M.scale * (1 + C), ps[0], "r") + gs(M.scale, ps[1], "g") + gs(M.scale * (1 - C), ps[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, p();
    const K = getComputedStyle(e).backdropFilter.includes("url(");
    K || (d = "", p()), e.classList.toggle("bends", K), u = c.map((I) => Yn[I]).join(" ");
  }
  function x() {
    i || (i = requestAnimationFrame(() => {
      i = 0, w();
    }));
  }
  const m = new ResizeObserver(([R]) => {
    const M = R.borderBoxSize?.[0], C = M ? { w: Math.round(M.inlineSize), h: Math.round(M.blockSize) } : { w: Math.round(R.contentRect.width), h: Math.round(R.contentRect.height) };
    C.w === a && C.h === s || (a = C.w, s = C.h, g(), x());
  });
  m.observe(e);
  let k = null;
  function S() {
    k?.removeEventListener("change", S), o = devicePixelRatio, k = matchMedia(`(resolution: ${o}dppx)`), k.addEventListener("change", S), x();
  }
  S();
  const A = dd(() => {
    g(), c.map((R) => Yn[R]).join(" ") !== u ? x() : p();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), A(), m.disconnect(), k.removeEventListener("change", S), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var kd = /* @__PURE__ */ P('<h2 class="svelte-6fjrsh"> </h2>'), Sd = /* @__PURE__ */ P("<section><!> <!></section>");
function co(e, t) {
  let r = ae(t, "title", 3, ""), a = ae(t, "middle", 3, !1);
  var s = Sd();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = kd(), p = f(d);
      D(() => L(p, r())), y(u, d);
    };
    X(l, (u) => {
      r() && u(i);
    });
  }
  var c = h(l, 2);
  ss(c, () => t.children), Bt(s, (u) => Ht?.(u)), D(() => o = Ie(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), y(e, s);
}
var Ed = /* @__PURE__ */ P('<span class="where svelte-7wjaef"> </span>'), Td = /* @__PURE__ */ Rn('<path d="m15 25 6.5 6.5L34 18"></path>'), Md = /* @__PURE__ */ Rn('<path d="M24 14v13M24 33.5v.1"></path>'), Ad = /* @__PURE__ */ P(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Rd = /* @__PURE__ */ P(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Pd = /* @__PURE__ */ P('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Cd = /* @__PURE__ */ P('<li class="dim svelte-7wjaef"> </li>'), Ld = /* @__PURE__ */ P('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Od = /* @__PURE__ */ P('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Nd = /* @__PURE__ */ P('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Id(e, t) {
  bt(t, !0);
  const r = (i) => {
    var c = Ed(), u = f(c);
    D(
      (d) => {
        ge(c, "title", t.batch.source), L(u, d);
      },
      [() => os(t.batch.source)]
    ), y(i, c);
  }, a = /* @__PURE__ */ j(() => t.batch.summary), s = /* @__PURE__ */ j(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ j(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ j(() => [
    [
      "Added",
      Hs(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && An(n(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(a).discarded && st(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && st(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && st(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && st(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && st(n(s))
    ]
  ].filter((i) => i[1]));
  co(e, {
    middle: !0,
    children: (i, c) => {
      var u = Nd(), d = Ve(u);
      let p;
      var v = h(f(d));
      {
        var g = (I) => {
          var z = Td();
          y(I, z);
        }, w = (I) => {
          var z = Md();
          y(I, z);
        };
        X(v, (I) => {
          n(a).complete ? I(g) : I(w, -1);
        });
      }
      var x = h(d, 2);
      {
        var m = (I) => {
          var z = Ad(), B = h(Ve(z), 2), G = h(f(B));
          r(G), y(I, z);
        }, k = (I) => {
          var z = Rd(), B = h(Ve(z), 2), G = f(B);
          r(G), y(I, z);
        }, S = (I) => {
          var z = Ld(), B = h(Ve(z), 2), G = f(B), N = h(G);
          r(N);
          var W = h(N), se = h(B, 2), fe = f(se);
          ct(fe, 17, () => n(a).problems, ($) => $.name + $.why, ($, _e) => {
            var ke = Pd(), le = f(ke), J = f(le), Y = h(le, 2), de = f(Y);
            D(() => {
              L(J, n(_e).name), L(de, n(_e).why);
            }), y($, ke);
          });
          var oe = h(fe, 2);
          {
            var ve = ($) => {
              var _e = Cd(), ke = f(_e);
              D((le) => L(ke, `and ${le ?? ""} more`), [
                () => st(n(a).problem_count - n(a).problems.length)
              ]), y($, _e);
            };
            X(oe, ($) => {
              n(a).problem_count > n(a).problems.length && $(ve);
            });
          }
          D(
            ($) => {
              L(G, `${$ ?? ""} in `), L(W, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Bs(n(a).problem_count, "file")]
          ), y(I, z);
        };
        X(x, (I) => {
          n(a).complete ? I(m) : n(a).checked ? I(S, -1) : I(k, 1);
        });
      }
      var A = h(x, 2);
      ct(A, 21, () => n(l), ([I, z]) => I, (I, z) => {
        var B = /* @__PURE__ */ j(() => Ir(n(z), 2));
        let G = () => n(B)[0], N = () => n(B)[1];
        var W = Od(), se = f(W), fe = f(se), oe = h(se), ve = f(oe);
        D(() => {
          L(fe, G()), L(ve, N());
        }), y(I, W);
      });
      var R = h(A, 2), M = f(R), C = h(M, 2), K = f(C);
      D(() => {
        p = Ie(d, 0, "mark svelte-7wjaef", null, p, { bad: !n(a).complete }), L(K, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), Q("click", M, function(...I) {
        t.onread?.apply(this, I);
      }), Q("click", C, () => {
        t.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), wt();
}
Rt(["click"]);
const Dd = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function mi(e) {
  const t = (
    /** @type {HTMLElement} */
    e.target
  ), r = (
    /** @type {HTMLElement} */
    e.currentTarget
  );
  if (t instanceof HTMLInputElement && e.key !== "ArrowDown") return;
  const s = t.closest("[data-col]") ?? r.querySelector("[data-col]");
  if (!s) return;
  const o = ga(s), l = o.indexOf(t);
  let i;
  if (e.key === "Home") i = o[0];
  else if (e.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Dd[e.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = ga(d)[ga(d).indexOf(t) + u];
    else if (d) {
      const p = ga(d);
      i = o[o.indexOf(u > 0 ? p[p.length - 1] : p[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const p = [...r.querySelectorAll("[data-col]")], v = p[p.indexOf(s) + u], g = v ? ga(v) : [];
      i = g.find((w) => w.dataset.current === "true") ?? g[0];
    }
  }
  e.preventDefault(), i?.focus();
}
function ga(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function la(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Qa(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var jd = /* @__PURE__ */ P('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), zd = /* @__PURE__ */ P('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function _i(e, t) {
  bt(t, !0);
  let r = ae(t, "items", 19, () => []), a = ae(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ V(null), o = /* @__PURE__ */ V(0), l = /* @__PURE__ */ V(0);
  Ct(() => {
    _(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), _(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), xn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return n(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      n(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  });
  function i(d) {
    a()(), d.run();
  }
  var c = zd();
  _t("pointerdown", an, (d) => n(s) && !n(s).contains(d.target) && a()()), _t("scroll", an, () => a()()), _t("blur", an, () => a()()), _t("keydown", an, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  ct(c, 21, r, (d) => d.label, (d, p) => {
    var v = jd(), g = f(v), w = f(g);
    D(() => L(w, n(p).label)), Q("click", v, () => i(n(p))), y(d, v);
  }), pn(c, (d) => _(s, d), () => n(s)), Bt(c, (d) => Ht?.(d)), D(() => u = Lt(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), Q("keydown", c, function(...d) {
    mi?.apply(this, d);
  }), Q("contextmenu", c, (d) => d.preventDefault()), lr(1, c, () => la, () => ({ duration: 140 })), lr(2, c, () => la, () => ({ duration: 90 })), y(e, c), wt();
}
Rt(["keydown", "contextmenu", "click"]);
var Fd = /* @__PURE__ */ P('<button class="menu svelte-boz1c"> </button>'), qd = /* @__PURE__ */ P('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function ms(e, t) {
  bt(t, !0);
  let r = ae(t, "no", 3, "Keep reviewing"), a = ae(t, "lasting", 3, !1), s = /* @__PURE__ */ V(void 0);
  Ct(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = qd(), l = f(o), i = f(l), c = f(i), u = h(i, 2);
  ss(u, () => t.children);
  var d = h(u, 2), p = f(d);
  {
    var v = (m) => {
      var k = Fd(), S = f(k);
      D(() => L(S, r())), Q("click", k, function(...A) {
        t.onno?.apply(this, A);
      }), y(m, k);
    };
    X(p, (m) => {
      r() && m(v);
    });
  }
  var g = h(p, 2);
  let w;
  var x = f(g);
  Bt(o, (m) => Ht?.(m)), pn(o, (m) => _(s, m), () => n(s)), D(() => {
    ge(o, "aria-label", t.title), L(c, t.title), w = Ie(g, 1, "menu svelte-boz1c", null, w, { go: !a(), lasting: a() }), L(x, t.yes);
  }), _t("cancel", o, (m) => {
    m.preventDefault(), t.onno();
  }), Q("click", o, (m) => m.target === n(s) && t.onno()), Q("keydown", o, (m) => m.stopPropagation()), Q("click", g, function(...m) {
    t.onyes?.apply(this, m);
  }), y(e, o), wt();
}
Rt(["click", "keydown"]);
const Pr = 236, Bd = 300, Zr = 6, Ha = 8, Us = 12, Hd = 42, Xo = 58, bi = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function wi(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: gi(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Kd(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = Vo(r, s, a, t)), s = [];
  }, l = wi(e);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((p) => p.index ?? []));
    r.push({ day: i, top: a, height: Xo, indices: u }), a += Xo;
    for (const d of c) {
      const p = { unit: d, items: d.items, first: !0, last: !0 };
      if (Cr([p], t) < Pr * 0.8) {
        o();
        const w = [[]];
        for (const m of d.items)
          Cr([{ unit: d, items: w.at(-1) }], t) <= Pr && w.push([]), w.at(-1).push(m);
        const x = Cr([{ unit: d, items: w[0] }], t);
        w.forEach((m, k) => {
          const S = k === w.length - 1;
          a = Vo(r, [{ unit: d, items: m, first: !k, last: S }], a, t, x);
        });
        continue;
      }
      const v = Cr(s, t), g = Cr([...s, p], t);
      s.length && g < Pr && Pr / g > v / Pr && o(), s.push(p), Cr(s, t) <= Pr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const ta = (e) => e.unit.items.length > 1;
function yi(e, t) {
  return ta(e) || ta(t) ? Us : Zr;
}
function Cr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= Zr * (s.items.length - 1) + (ta(s) ? Ha * 2 : 0), o && (r -= yi(e[o - 1], s));
    for (const l of s.items) a += bi(l);
  }), a ? r / a : 1 / 0;
}
function Vo(e, t, r, a, s = 0) {
  const o = Cr(t, a), l = s ? Math.min(o, s) : o <= Bd ? o : Pr, i = Math.round(l), c = t.some(ta), { first: u, last: d } = t[0], p = c && u ? Hd : 0, v = d ? Ha : Zr;
  c && e.at(-1)?.panels?.length === 0 && (r += Us - Zr);
  const g = [], w = [];
  let x = 0;
  t.forEach((k, S) => {
    S && (x += yi(t[S - 1], k));
    const A = Math.round(x);
    if (ta(k) && (x += Ha), k.items.forEach((R, M) => {
      M && (x += Zr);
      const C = Math.round(x);
      x += bi(R) * l, g.push({ index: R.index, twin: R.twin, x: C, y: p, w: Math.round(x) - C, h: i });
    }), ta(k)) {
      x += Ha;
      const { g: R, size: M } = k.unit, C = s ? a : Math.round(x) - A;
      w.push({ g: R, size: M, x: A, w: C, h: p + i + v, label: u, last: d });
    }
  });
  const m = p + i + (c ? v : 0);
  return e.push({ top: r, height: m, tiles: g, panels: w }), r + m + (c ? d ? Us : 0 : Zr);
}
function Yd(e, t, r) {
  const a = e.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = a.findIndex((c) => c.some((u) => u.index === t));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const c = a.flat(), u = c.findIndex((d) => d.index === t) + (r === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? t;
  }
  const o = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!o) return t;
  const l = a[s].find((c) => c.index === t), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function Ud(e, t, r) {
  let a = t;
  for (; e[a]?.g === e[t].g; ) a += r;
  if (!e[a]) return t;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function _s(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const Ka = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function xi(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const Wd = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Jo(e, t, r, a = xi(t)) {
  const s = t.filter((l) => Ka[e].has(l, a, r)), o = wi(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Gd(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function ki(e) {
  try {
    const t = Uint8Array.from(atob(e), (N) => N.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, p = a >> 15, v = Math.max(3, p ? c ? 5 : 7 : a & 7), g = Math.max(3, p ? a & 7 : c ? 5 : 7);
    let w = c ? 6 : 5, x = 0;
    const m = (N, W, se) => {
      const fe = [];
      for (let oe = 0; oe < W; oe++)
        for (let ve = oe ? 0 : 1; ve * W < N * (W - oe); ve++) {
          const $ = t[w + (x >> 1)] >> ((x++ & 1) << 2) & 15;
          fe.push(($ / 7.5 - 1) * se);
        }
      return fe;
    }, k = m(v, g, i), S = m(3, 3, u * 1.25), A = m(3, 3, d * 1.25), R = v / g, M = Math.max(1, Math.round(R > 1 ? 32 : 32 * R)), C = Math.max(1, Math.round(R > 1 ? 32 / R : 32)), K = document.createElement("canvas");
    K.width = M, K.height = C;
    const I = K.getContext("2d", { willReadFrequently: !0 }), z = I.createImageData(M, C), B = [], G = [];
    for (let N = 0, W = 0; N < C; N++)
      for (let se = 0; se < M; se++, W += 4) {
        let fe = s, oe = o, ve = l;
        for (let le = 0; le < v; le++) B[le] = Math.cos(Math.PI / M * (se + 0.5) * le);
        for (let le = 0; le < g; le++) G[le] = Math.cos(Math.PI / C * (N + 0.5) * le);
        for (let le = 0, J = 0; le < g; le++)
          for (let Y = le ? 0 : 1; Y * g < v * (g - le); Y++, J++)
            fe += k[J] * B[Y] * G[le] * 2;
        for (let le = 0, J = 0; le < 3; le++)
          for (let Y = le ? 0 : 1; Y < 3 - le; Y++, J++) {
            const de = B[Y] * G[le] * 2;
            oe += S[J] * de, ve += A[J] * de;
          }
        const $ = fe - 2 / 3 * oe, _e = (3 * fe - $ + ve) / 2, ke = _e - ve;
        z.data[W] = Math.max(0, Math.min(255, Math.round(255 * _e))), z.data[W + 1] = Math.max(0, Math.min(255, Math.round(255 * ke))), z.data[W + 2] = Math.max(0, Math.min(255, Math.round(255 * $))), z.data[W + 3] = 255;
      }
    return I.putImageData(z, 0, 0), K.toDataURL();
  } catch {
    return null;
  }
}
var Xd = /* @__PURE__ */ P("<span> </span>"), Vd = /* @__PURE__ */ P('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Jd = /* @__PURE__ */ P('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Zd(e, t) {
  bt(t, !0);
  const r = /* @__PURE__ */ j(() => [
    t.best && "Best",
    Za(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = Jd();
  let s, o;
  var l = f(a), i = f(l), c = h(l, 2);
  ct(c, 20, () => n(r), (g) => g, (g, w) => {
    var x = Xd();
    let m;
    var k = f(x);
    D(
      (S) => {
        m = Ie(x, 1, "svelte-1q5l86f", null, m, S), L(k, w);
      },
      [
        () => ({ best: w === "Best", hint: w === Za(t.shot) })
      ]
    ), y(g, x);
  });
  var u = h(c, 2), d = f(u);
  {
    var p = (g) => {
      var w = Zt("Discard");
      y(g, w);
    }, v = (g) => {
      var w = Vd(), x = Ve(w), m = f(x);
      D(() => L(m, t.shot.old ? "Turned down before" : "Discarded")), y(g, w);
    };
    X(d, (g) => {
      t.kept ? g(p) : g(v, -1);
    });
  }
  D(
    (g, w) => {
      s = Ie(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ge(a, "data-shot", t.shot.s), ge(a, "data-at", t.box.index), o = Lt(a, "", o, g), ge(l, "aria-label", t.shot.files[0]), ge(i, "src", w), ge(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${ki(t.shot.th)})` : null
      }),
      () => Fs(t.shot)
    ]
  ), Q("contextmenu", a, function(...g) {
    t.onmenu?.apply(this, g);
  }), Q("click", l, function(...g) {
    t.onopen?.apply(this, g);
  }), Q("click", u, function(...g) {
    t.onflip?.apply(this, g);
  }), y(e, a), wt();
}
Rt(["contextmenu", "click"]);
const Si = "photos.theme", Ei = "dark";
function Ti() {
  return document.documentElement.dataset.theme === "light" ? "light" : Ei;
}
function Qd() {
  const e = localStorage.getItem(Si), t = e === "dark" || e === "light" ? e : Ei;
  return document.documentElement.dataset.theme = t, t;
}
function Mi(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(Si, e), e;
}
var $d = /* @__PURE__ */ Rn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), ef = /* @__PURE__ */ Rn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), tf = /* @__PURE__ */ P('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Ws(e, t) {
  bt(t, !0);
  let r = /* @__PURE__ */ V(xt(Ti()));
  const a = /* @__PURE__ */ j(() => n(r) === "dark" ? "White background" : "Black background");
  var s = tf(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = $d();
      y(u, d);
    }, c = (u) => {
      var d = ef();
      y(u, d);
    };
    X(l, (u) => {
      n(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  D(() => {
    ge(s, "title", n(a)), ge(s, "aria-label", n(a));
  }), Q("click", s, () => _(r, Mi(n(r) === "dark" ? "light" : "dark"), !0)), y(e, s), wt();
}
Rt(["click"]);
var nf = /* @__PURE__ */ P('<h1 class="svelte-1i8pk67">Add photos</h1>'), rf = /* @__PURE__ */ P('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Ai(e, t) {
  bt(t, !0);
  let r = ae(t, "children", 3, void 0), a = ae(t, "wide", 3, !1), s = ae(t, "height", 15, 0);
  var o = rf();
  let l;
  var i = f(o), c = f(i), u = f(c), d = h(c, 2), p = f(d);
  {
    var v = (m) => {
      var k = Vn(), S = Ve(k);
      ss(S, r), y(m, k);
    }, g = (m) => {
      var k = nf();
      y(m, k);
    };
    X(p, (m) => {
      r() ? m(v) : m(g, -1);
    });
  }
  var w = h(d, 2), x = f(w);
  Ws(x, {}), Bt(i, (m) => Ht?.(m)), da(() => Hr(i, "clientHeight", s)), D(() => l = Ie(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), Q("click", u, () => location.assign("/")), y(e, o), wt();
}
Rt(["click"]);
var af = /* @__PURE__ */ P('<span class="hint svelte-nogjv9"> </span>'), sf = /* @__PURE__ */ P('<img alt="" decoding="sync" draggable="false"/>'), of = /* @__PURE__ */ P('<figcaption class="svelte-nogjv9">New</figcaption>'), lf = /* @__PURE__ */ P('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), cf = /* @__PURE__ */ P('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), uf = /* @__PURE__ */ P('<span class="best svelte-nogjv9">Best</span> ', 1), df = /* @__PURE__ */ P('<span class="which svelte-nogjv9"><!> alike</span>'), ff = /* @__PURE__ */ P('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), vf = /* @__PURE__ */ P('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function hf(e, t) {
  bt(t, !0);
  const r = 15, a = /* @__PURE__ */ j(() => t.members[t.index]), s = /* @__PURE__ */ j(() => n(a).twin ?? t.group.find((H) => H.twin)?.twin), o = /* @__PURE__ */ j(() => {
    const H = t.members.findIndex((Ne) => Ne.g === n(a).g), me = t.members.filter((Ne) => Ne.g === n(a).g).length, xe = me > r ? t.index : H + Math.floor((me - 1) / 2), Ye = Math.max(0, Math.min(xe - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(Ye, Ye + r).map((Ne, Re) => ({ item: Ne, at: Ye + Re }));
  }), l = /* @__PURE__ */ j(() => t.members.map((H, me) => ({ item: H, at: me })).filter(({ item: H, at: me }) => Math.abs(me - t.index) < 2 || H.g === n(a).g && Math.abs(me - t.index) < 12));
  let i = /* @__PURE__ */ V(0), c = /* @__PURE__ */ V(0);
  function u(H) {
    if (!H.w || !H.h) return { w: n(i), h: n(c) };
    const me = Math.min(n(i) / H.w, n(c) / H.h);
    return { w: Math.round(H.w * me), h: Math.round(H.h * me) };
  }
  let d = /* @__PURE__ */ V(null);
  Ct(() => {
    n(d).showModal(), n(d).focus();
  });
  let p = /* @__PURE__ */ V(null);
  Ct(() => {
    t.index, n(p)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = vf(), g = f(v), w = f(g), x = f(w), m = h(w, 2), k = f(m), S = h(m, 2);
  {
    var A = (H) => {
      var me = af(), xe = f(me);
      D((Ye) => L(xe, Ye), [() => Za(n(a))]), y(H, me);
    }, R = /* @__PURE__ */ j(() => Za(n(a)));
    X(S, (H) => {
      n(R) && H(A);
    });
  }
  var M = h(S, 4), C = f(M), K = h(M, 2);
  Bt(K, (H) => Ht?.(H));
  var I = h(g, 2), z = f(I);
  Bt(z, (H) => Ht?.(H));
  var B = h(z, 2);
  let G;
  var N = f(B);
  ct(N, 21, () => n(l), ({ item: H, at: me }) => H.s, (H, me) => {
    let xe = () => n(me).item, Ye = () => n(me).at;
    const Ne = /* @__PURE__ */ j(() => u(xe()));
    var Re = sf();
    let Pe, Ge;
    D(
      (Ze, Qe) => {
        ge(Re, "src", Ze), Pe = Ie(Re, 1, "svelte-nogjv9", null, Pe, { now: Ye() === t.index }), Ge = Lt(Re, "", Ge, Qe);
      },
      [
        () => od(xe()),
        () => ({
          width: `${n(Ne).w ?? ""}px`,
          height: `${n(Ne).h ?? ""}px`,
          "background-image": `url(${Fs(xe()) ?? ""})`
        })
      ]
    ), y(H, Re);
  });
  var W = h(N, 2);
  {
    var se = (H) => {
      var me = of();
      y(H, me);
    };
    X(W, (H) => {
      n(s) && H(se);
    });
  }
  var fe = h(B, 2);
  {
    var oe = (H) => {
      const me = /* @__PURE__ */ j(() => u(n(s)));
      var xe = lf(), Ye = f(xe), Ne = f(Ye);
      let Re;
      var Pe = h(Ye, 2), Ge = f(Pe);
      D(
        (Ze) => {
          ge(Ne, "src", `/d/${n(s).s ?? ""}.webp`), Re = Lt(Ne, "", Re, {
            width: `${n(me).w ?? ""}px`,
            height: `${n(me).h ?? ""}px`
          }), L(Ge, `Already in your library${Ze ?? ""}`);
        },
        [
          () => n(s).t ? `, ${qs(n(s).t.slice(0, 10))}` : ""
        ]
      ), y(H, xe);
    };
    X(fe, (H) => {
      n(s) && H(oe);
    });
  }
  var ve = h(fe, 2);
  Bt(ve, (H) => Ht?.(H));
  var $ = h(I, 2), _e = f($);
  ct(_e, 21, () => n(o), ({ item: H, at: me }) => H.s, (H, me) => {
    let xe = () => n(me).item, Ye = () => n(me).at;
    var Ne = cf();
    let Re;
    var Pe = f(Ne);
    D(
      (Ge) => {
        Re = Ie(Ne, 1, "small svelte-nogjv9", null, Re, {
          now: Ye() === t.index,
          out: !t.kept[xe().s],
          linked: Ye() > 0 && t.members[Ye() - 1].g === xe().g
        }), ge(Ne, "aria-label", xe().files[0]), ge(Pe, "src", Ge);
      },
      [() => Fs(xe())]
    ), Q("click", Ne, () => t.ongo(Ye() - t.index)), y(H, Ne);
  }), pn(_e, (H) => _(p, H), () => n(p));
  var ke = h(_e, 2), le = f(ke);
  {
    var J = (H) => {
      var me = df(), xe = f(me);
      {
        var Ye = (Re) => {
          var Pe = uf(), Ge = h(Ve(Pe));
          D(() => L(Ge, ` of ${t.group.length ?? ""}`)), y(Re, Pe);
        }, Ne = (Re) => {
          var Pe = Zt();
          D((Ge) => L(Pe, `${Ge ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), y(Re, Pe);
        };
        X(xe, (Re) => {
          t.best ? Re(Ye) : Re(Ne, -1);
        });
      }
      y(H, me);
    };
    X(le, (H) => {
      t.group.length > 1 && H(J);
    });
  }
  var Y = h(le, 2);
  let de;
  var re = f(Y), we = h(Y, 2), Se = f(we), Ae = h(Se), be = f(Ae), ie = h(we, 2);
  {
    var pe = (H) => {
      var me = ff();
      Q("click", me, function(...xe) {
        t.onbest?.apply(this, xe);
      }), y(H, me);
    };
    X(ie, (H) => {
      t.group.length > 1 && H(pe);
    });
  }
  Bt(ke, (H) => Ht?.(H)), pn(v, (H) => _(d, H), () => n(d)), D(
    (H, me, xe, Ye) => {
      ge(v, "aria-label", n(a).files[0]), L(x, H), L(k, `${me ?? ""}${xe ?? ""} · ${Ye ?? ""}`), L(C, `${t.index + 1} of ${t.members.length ?? ""}`), z.disabled = t.index === 0, G = Ie(B, 1, "svelte-nogjv9", null, G, { out: !t.kept[n(a).s] }), ve.disabled = t.index === t.members.length - 1, de = Ie(Y, 1, "state svelte-nogjv9", null, de, { gone: !t.kept[n(a).s] }), L(re, t.kept[n(a).s] ? "Keeping" : "Discarded"), L(Se, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), L(be, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => qs(gi(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => An(n(a).bytes)
    ]
  ), _t("cancel", v, (H) => {
    H.preventDefault(), t.onclose();
  }), _t("wheel", v, (H) => H.preventDefault()), Q("click", K, function(...H) {
    t.onclose?.apply(this, H);
  }), Q("click", z, () => t.ongo(-1)), Hr(N, "clientWidth", (H) => _(i, H)), Hr(N, "clientHeight", (H) => _(c, H)), Q("click", ve, () => t.ongo(1)), Q("click", we, function(...H) {
    t.onflip?.apply(this, H);
  }), y(e, v), wt();
}
Rt(["click"]);
var pf = /* @__PURE__ */ P('<button> <span class="size svelte-1bn1j5r"> </span></button>'), gf = /* @__PURE__ */ P('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), mf = /* @__PURE__ */ P('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), _f = /* @__PURE__ */ P("<div><!></div>"), bf = /* @__PURE__ */ P('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), wf = /* @__PURE__ */ P('<div class="row svelte-1bn1j5r"><!> <!></div>'), yf = /* @__PURE__ */ P('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), xf = /* @__PURE__ */ P('<p class="empty svelte-1bn1j5r"> </p>'), kf = /* @__PURE__ */ P('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Sf = /* @__PURE__ */ P('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Zo = /* @__PURE__ */ P("<li> </li>"), Ef = /* @__PURE__ */ P('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Tf = /* @__PURE__ */ P("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Mf = /* @__PURE__ */ P('<kbd class="svelte-1bn1j5r"> </kbd>'), Af = /* @__PURE__ */ P('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Rf = /* @__PURE__ */ P('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Pf = /* @__PURE__ */ P('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Cf(e, t) {
  bt(t, !0);
  let r = ae(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ V([]), o = /* @__PURE__ */ V(xt({})), l = /* @__PURE__ */ V(!1), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V("all"), u = /* @__PURE__ */ V([]), d = /* @__PURE__ */ V(
    0
    // what a key acts on
  ), p = /* @__PURE__ */ V(
    !1
    // drawn round it once a key has been used
  ), v = !1, g = /* @__PURE__ */ V(!1), w = /* @__PURE__ */ V(
    ""
    // "add", "cancel" or "keys"
  ), x = /* @__PURE__ */ V([]), m = /* @__PURE__ */ V(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ V(0), S = /* @__PURE__ */ V(0), A = /* @__PURE__ */ V(800), R = /* @__PURE__ */ V(56);
  const M = /* @__PURE__ */ j(() => xi(n(s))), C = /* @__PURE__ */ j(() => new Set([...n(M).values()].filter((O) => O.length > 1).map((O) => _s(O).s))), K = /* @__PURE__ */ j(() => Kd(n(u), n(k))), I = /* @__PURE__ */ j(() => n(K).rows.filter((O) => O.top + O.height > n(S) - a && O.top < n(S) + n(A) + a)), z = /* @__PURE__ */ j(() => {
    const O = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const b of n(s))
      n(o)[b.s] ? (O.keeping += 1, O.bytes += b.bytes, b.k === "video" && (O.videos += 1)) : b.old || (O.discarding += 1);
    return O;
  }), B = /* @__PURE__ */ j(() => Hs(n(z).keeping - n(z).videos, n(z).videos)), G = /* @__PURE__ */ j(() => Object.keys(Ka).map((O) => [
    O,
    n(s).reduce((b, F) => b + (Ka[O].has(F, n(M), n(o)) ? 1 : 0), 0)
  ]));
  async function N() {
    try {
      _(s, Wd((await On.shots()).shots)), _(o, Object.fromEntries(n(s).map((O) => [O.s, O.keep])), !0), n(l) ? _(u, Jo(n(c), n(s), n(o))) : await oe(se.view ?? n(c)), _(l, !0);
    } catch (O) {
      _(i, O.message, !0);
    }
  }
  const W = "photos.import.places";
  let se = {};
  const fe = () => {
    n(l) && (se = {
      ...se,
      of: t.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem(W, JSON.stringify(se)));
  };
  xn(() => {
    const O = JSON.parse(sessionStorage.getItem(W) ?? "{}");
    O.of === t.batch.created_at && (se = O), N();
  });
  async function oe(O) {
    fe();
    const b = O === n(c) && n(l) ? 0 : se[O] ?? 0;
    _(c, O, !0), _(u, Jo(O, n(s), n(o), n(M))), _(d, 0), _(p, v = !1, !0), await Ar(), scrollTo(0, b);
  }
  let ve = Promise.resolve();
  function $(O) {
    for (const [b, F] of O) n(o)[b] = F;
    ve = ve.then(async () => {
      try {
        for (const b of [!0, !1]) {
          const F = O.filter((ce) => ce[1] === b).map((ce) => ce[0]);
          F.length && await On.choose(b ? "keep" : "discard", F);
        }
        _(i, "");
      } catch (b) {
        await N(), _(i, `That was not saved. ${b.message}`);
      }
    });
  }
  function _e(O) {
    const b = O.filter(([F, ce]) => n(o)[F.s] !== ce).map(([F, ce]) => [F.s, ce]);
    return b.length ? (_(x, [
      ...n(x),
      b.map(([F, ce]) => [F, !ce])
    ]), $(b), !0) : !1;
  }
  function ke() {
    const O = n(x).at(-1);
    if (!O) return;
    _(x, n(x).slice(0, -1)), $(O);
    const b = n(u).findIndex((F) => F.s === O[0][0]);
    b >= 0 && re(b);
  }
  const le = (O, b) => _e(n(M).get(O).map((F) => [F, b]));
  function J(O) {
    const b = _s(n(M).get(O));
    _e(n(M).get(O).map((F) => [F, F === b])), n(g) && n(u).includes(b) && re(n(u).indexOf(b));
  }
  function Y(O) {
    _(d, O, !0), v = _(g, !0);
  }
  function de(O) {
    const b = [
      { label: "Open", run: () => Y(n(u).indexOf(O)) },
      {
        label: n(o)[O.s] ? "Discard" : "Keep",
        run: () => _e([[O, !n(o)[O.s]]])
      }
    ];
    return n(M).get(O.g).length < 2 ? b : [
      ...b,
      {
        label: "Keep only the best alike",
        run: () => J(O.g)
      },
      { label: "Keep all alike", run: () => le(O.g, !0) },
      { label: "Discard all alike", run: () => le(O.g, !1) }
    ];
  }
  async function re(O) {
    _(d, Math.min(Math.max(O, 0), n(u).length - 1), !0), _(p, v = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Ar();
    const b = we(n(d));
    if (!b) return;
    const F = n(R) + 30;
    b.top < scrollY ? scrollTo({ top: b.top - 12 }) : b.top + b.height + F > scrollY + innerHeight - 90 && scrollTo({ top: b.top + b.height + F - innerHeight + 90 });
  }
  const we = (O) => n(K).rows.find((b) => b.tiles?.some((F) => F.index === O));
  function Se() {
    const O = we(n(d)), b = O && O.top + n(R) + 30 - scrollY;
    return v && O && b + O.height > n(R) && b < innerHeight;
  }
  function Ae(O) {
    if (!O.movementX && !O.movementY) return;
    const b = O.target.closest("[data-shot]");
    b && (_(d, Number(b.dataset.at), !0), v = !0, _(p, !1));
  }
  function be(O) {
    if (n(w) || n(m) || !n(u).length || O.altKey || O.metaKey) return;
    const b = O.key.length === 1 ? O.key.toLowerCase() : O.key, F = n(u)[n(d)];
    if (O.ctrlKey) {
      if (b !== "z") return;
      ke();
    } else if (b === "Escape") _(g, !1);
    else if (b === "?") _(w, "keys");
    else if (b === "u") ke();
    else {
      if ((b === "Enter" || b === " ") && O.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (ie.has(b)) {
        if (!n(g) && !Se()) re(H());
        else if (n(g) && (b === "ArrowUp" || b === "ArrowDown"))
          re(Ud(n(u), n(d), b === "ArrowDown" ? 1 : -1));
        else if (b.startsWith("Arrow")) re(Yd(n(K).rows, n(d), b));
        else if (b === "Enter" || b === " ")
          _(g, !n(g)), _(p, !0);
        else if (b === "a") le(F.g, !0);
        else if (b === "b") J(F.g);
        else if (b === "k") _e([[F, !0]]);
        else if ((b === "x" || b === "Delete") && O.shiftKey) le(F.g, !1);
        else if (b === "x" || b === "Delete") {
          const ce = n(o)[F.s];
          _e([[F, !ce]]), ce && n(g) && re(n(d) + 1);
        }
      } else return;
    }
    !n(g) && !O.ctrlKey && b.length === 1 && _(p, v, !0), O.preventDefault();
  }
  const ie = /* @__PURE__ */ new Set([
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
  function pe(O) {
    const b = O.filter((F) => n(u)[F].k === "video").length;
    return Hs(O.length - b, b);
  }
  function H() {
    return n(K).rows.find((b) => b.tiles?.some((F) => F.index !== void 0) && b.top >= scrollY)?.tiles.find((b) => b.index !== void 0).index ?? 0;
  }
  function me(O) {
    const b = n(M).get(O.g), F = b.filter((Me) => n(o)[Me.s]), ce = O.size < b.length ? `${O.size} of ${b.length} alike` : `${b.length} alike`;
    return {
      several: b.length > 1,
      says: b.length > 1 ? ce : "Like one you have",
      twin: b.length > 1 && b.some((Me) => Me.twin) ? "and like one you have" : "",
      keeping: F.length < b.length ? `keeping ${F.length ? st(F.length) : "none"}` : "",
      best: F.length === 1 && F[0] === _s(b),
      all: F.length === b.length,
      none: !F.length
    };
  }
  var xe = Pf();
  _t("keydown", an, be), _t("pagehide", an, fe);
  var Ye = Ve(xe);
  Ai(Ye, {
    wide: !0,
    get height() {
      return n(R);
    },
    set height(O) {
      _(R, O, !0);
    },
    children: (O, b) => {
      var F = Vn(), ce = Ve(F);
      ct(ce, 17, () => n(G), ([Me, ze]) => Me, (Me, ze) => {
        var Oe = /* @__PURE__ */ j(() => Ir(n(ze), 2));
        let He = () => n(Oe)[0], ne = () => n(Oe)[1];
        var Ee = Vn(), Xe = Ve(Ee);
        {
          var De = (Te) => {
            var Ce = pf();
            let Ue;
            var $e = f(Ce), tt = h($e), je = f(tt);
            D(
              (Fe) => {
                Ue = Ie(Ce, 1, "menu", null, Ue, { on: n(c) === He() }), ge(Ce, "aria-pressed", n(c) === He()), L($e, `${Ka[He()].label ?? ""} `), L(je, Fe);
              },
              [() => st(ne())]
            ), Q("click", Ce, () => oe(He())), y(Te, Ce);
          };
          X(Xe, (Te) => {
            (ne() || He() === "all" || He() === n(c)) && Te(De);
          });
        }
        y(Me, Ee);
      }), y(O, F);
    },
    $$slots: { default: !0 }
  });
  var Ne = h(Ye, 2);
  let Re;
  var Pe = f(Ne);
  let Ge;
  ct(Pe, 21, () => n(I), (O) => O.top, (O, b) => {
    var F = Vn(), ce = Ve(F);
    {
      var Me = (Oe) => {
        var He = wf();
        let ne;
        var Ee = f(He);
        ct(Ee, 17, () => n(b).panels, (De) => De.x, (De, Te) => {
          var Ce = _f();
          let Ue, $e;
          var tt = f(Ce);
          {
            var je = (Fe) => {
              const Ke = /* @__PURE__ */ j(() => me(n(Te)));
              var mt = mf(), Tt = Ve(mt), St = f(Tt), zt = f(St), Xt = h(St, 2);
              {
                var en = (Et) => {
                  var Mt = Zt();
                  D((ee) => L(Mt, ee), [
                    () => [n(Ke).twin, n(Ke).keeping].filter(Boolean).join(", ")
                  ]), y(Et, Mt);
                };
                X(Xt, (Et) => {
                  n(Te).w > 480 && Et(en);
                });
              }
              var yt = h(Tt, 2);
              {
                var Kt = (Et) => {
                  var Mt = gf(), ee = Ve(Mt), Le = h(ee, 2), Be = h(Le, 2);
                  D(() => {
                    ee.disabled = n(Ke).best, Le.disabled = n(Ke).all, Be.disabled = n(Ke).none;
                  }), Q("click", ee, () => J(n(Te).g)), Q("click", Le, () => le(n(Te).g, !0)), Q("click", Be, () => le(n(Te).g, !1)), y(Et, Mt);
                };
                X(yt, (Et) => {
                  n(Ke).several && Et(Kt);
                });
              }
              D(() => L(zt, n(Ke).says)), y(Fe, mt);
            };
            X(tt, (Fe) => {
              n(Te).label && Fe(je);
            });
          }
          D(() => {
            Ue = Ie(Ce, 1, "panel svelte-1bn1j5r", null, Ue, { first: n(Te).label, last: n(Te).last }), $e = Lt(Ce, "", $e, {
              left: `${n(Te).x ?? ""}px`,
              width: `${n(Te).w ?? ""}px`,
              height: `${n(Te).h ?? ""}px`
            });
          }), y(De, Ce);
        });
        var Xe = h(Ee, 2);
        ct(Xe, 17, () => n(b).tiles, (De) => De.twin ? `twin ${De.x}` : n(u)[De.index].s, (De, Te) => {
          var Ce = Vn(), Ue = Ve(Ce);
          {
            var $e = (je) => {
              var Fe = bf();
              let Ke;
              var mt = f(Fe);
              D(() => {
                Ke = Lt(Fe, "", Ke, {
                  left: `${n(Te).x ?? ""}px`,
                  top: `${n(Te).y ?? ""}px`,
                  width: `${n(Te).w ?? ""}px`,
                  height: `${n(Te).h ?? ""}px`
                }), ge(mt, "src", `/t/${n(Te).twin.s ?? ""}.webp`);
              }), y(je, Fe);
            }, tt = (je) => {
              const Fe = /* @__PURE__ */ j(() => n(u)[n(Te).index]);
              {
                let Ke = /* @__PURE__ */ j(() => n(C).has(n(Fe).s)), mt = /* @__PURE__ */ j(() => n(p) && n(d) === n(Te).index);
                Zd(je, {
                  get shot() {
                    return n(Fe);
                  },
                  get box() {
                    return n(Te);
                  },
                  get kept() {
                    return n(o)[n(Fe).s];
                  },
                  get best() {
                    return n(Ke);
                  },
                  get focused() {
                    return n(mt);
                  },
                  onopen: () => Y(n(Te).index),
                  onflip: () => _e([[n(Fe), !n(o)[n(Fe).s]]]),
                  onmenu: (Tt) => {
                    Tt.preventDefault(), _(d, n(Te).index, !0), _(m, { x: Tt.clientX, y: Tt.clientY, shot: n(Fe) });
                  }
                });
              }
            };
            X(Ue, (je) => {
              n(Te).twin ? je($e) : je(tt, -1);
            });
          }
          y(De, Ce);
        }), D(() => ne = Lt(He, "", ne, {
          top: `${n(b).top ?? ""}px`,
          height: `${n(b).height ?? ""}px`
        })), y(Oe, He);
      }, ze = (Oe) => {
        var He = yf();
        let ne;
        var Ee = f(He), Xe = h(Ee), De = f(Xe);
        D(
          (Te, Ce) => {
            ne = Lt(He, "", ne, { top: `${n(b).top ?? ""}px` }), L(Ee, `${Te ?? ""} `), L(De, Ce);
          },
          [
            () => qs(n(b).day),
            () => pe(n(b).indices)
          ]
        ), y(Oe, He);
      };
      X(ce, (Oe) => {
        n(b).tiles ? Oe(Me) : Oe(ze, -1);
      });
    }
    y(O, F);
  });
  var Ze = h(Pe, 2);
  {
    var Qe = (O) => {
      var b = xf(), F = f(b);
      D(() => L(F, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(O, b);
    };
    X(Ze, (O) => {
      n(l) && !n(u).length && O(Qe);
    });
  }
  var We = h(Ne, 2);
  {
    var ft = (O) => {
      var b = Sf(), F = f(b);
      {
        var ce = (je) => {
          var Fe = kf(), Ke = f(Fe);
          D(() => L(Ke, n(i) || r())), y(je, Fe);
        };
        X(F, (je) => {
          (n(i) || r()) && je(ce);
        });
      }
      var Me = h(F, 2), ze = f(Me);
      let Oe;
      var He = h(f(ze)), ne = f(He), Ee = h(He, 4);
      let Xe;
      var De = f(Ee), Te = h(ze, 2), Ce = h(Te, 2), Ue = h(Ce, 2), $e = h(Ue, 2), tt = f($e);
      Bt(Me, (je) => Ht?.(je)), D(
        (je, Fe, Ke) => {
          Oe = Lt(ze, "", Oe, je), L(ne, Fe), Xe = Ie(Ee, 1, "svelte-1bn1j5r", null, Xe, { some: n(z).discarding }), L(De, Ke), Ue.disabled = !n(x).length, $e.disabled = !n(l), L(tt, n(B) ? `Add ${n(B)}` : "Finish");
        },
        [
          () => ({ "--digits": `${st(n(s).length).length ?? ""}ch` }),
          () => st(n(z).keeping),
          () => st(n(z).discarding)
        ]
      ), Q("click", Te, () => _(w, "cancel")), Q("click", Ce, () => _(w, "keys")), Q("click", Ue, ke), Q("click", $e, () => _(w, "add")), y(O, b);
    };
    X(We, (O) => {
      (n(l) || n(i)) && O(ft);
    });
  }
  var Pt = h(We, 2);
  {
    var kt = (O) => {
      {
        let b = /* @__PURE__ */ j(() => de(n(m).shot));
        _i(O, {
          get x() {
            return n(m).x;
          },
          get y() {
            return n(m).y;
          },
          get items() {
            return n(b);
          },
          onclose: () => _(m, null)
        });
      }
    };
    X(Pt, (O) => {
      n(m) && O(kt);
    });
  }
  var lt = h(Pt, 2);
  {
    var it = (O) => {
      const b = /* @__PURE__ */ j(() => n(M).get(n(u)[n(d)].g));
      {
        let F = /* @__PURE__ */ j(() => n(C).has(n(u)[n(d)].s));
        hf(O, {
          get members() {
            return n(u);
          },
          get index() {
            return n(d);
          },
          get kept() {
            return n(o);
          },
          get best() {
            return n(F);
          },
          get group() {
            return n(b);
          },
          ongo: (ce) => re(n(d) + ce),
          onflip: () => _e([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => J(n(u)[n(d)].g),
          onclose: () => _(g, !1)
        });
      }
    };
    X(lt, (O) => {
      n(g) && n(u)[n(d)] && O(it);
    });
  }
  var ht = h(lt, 2);
  {
    var nt = (O) => {
      {
        let b = /* @__PURE__ */ j(() => n(B) ? `Add ${n(B)}?` : "Finish without adding any?"), F = /* @__PURE__ */ j(() => n(B) ? `Add ${n(B)}` : "Finish");
        ms(O, {
          get title() {
            return n(b);
          },
          get yes() {
            return n(F);
          },
          onno: () => _(w, ""),
          onyes: async () => {
            _(w, ""), await ve, t.onadd();
          },
          children: (ce, Me) => {
            var ze = Ef(), Oe = f(ze);
            {
              var He = (Ce) => {
                var Ue = Zo(), $e = f(Ue);
                D((tt) => L($e, `${tt ?? ""} will be copied into the library.`), [() => An(n(z).bytes)]), y(Ce, Ue);
              };
              X(Oe, (Ce) => {
                n(B) && Ce(He);
              });
            }
            var ne = h(Oe, 2);
            {
              var Ee = (Ce) => {
                var Ue = Zo(), $e = f(Ue);
                D((tt) => L($e, `The ${tt ?? ""} discarded will be remembered as turned down.`), [() => st(n(z).discarding)]), y(Ce, Ue);
              };
              X(ne, (Ce) => {
                n(z).discarding && Ce(Ee);
              });
            }
            var Xe = h(ne, 2), De = h(f(Xe)), Te = f(De);
            D(
              (Ce) => {
                ge(De, "title", t.batch.source), L(Te, Ce);
              },
              [() => os(t.batch.source)]
            ), y(ce, ze);
          },
          $$slots: { default: !0 }
        });
      }
    }, et = (O) => {
      ms(O, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => _(w, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (b, F) => {
          var ce = Tf();
          y(b, ce);
        },
        $$slots: { default: !0 }
      });
    }, rt = (O) => {
      ms(O, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => _(w, ""),
        onyes: () => _(w, ""),
        children: (b, F) => {
          var ce = Rf(), Me = Ve(ce);
          ct(
            Me,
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
            ([ze, Oe]) => ze,
            (ze, Oe) => {
              var He = /* @__PURE__ */ j(() => Ir(Oe, 2));
              let ne = () => n(He)[0], Ee = () => n(He)[1];
              var Xe = Af(), De = Ve(Xe);
              ct(De, 20, () => ne().split(" "), (Ue) => Ue, (Ue, $e) => {
                var tt = Mf(), je = f(tt);
                D(() => L(je, $e)), y(Ue, tt);
              });
              var Te = h(De, 2), Ce = f(Te);
              D(() => L(Ce, Ee())), y(ze, Xe);
            }
          ), y(b, ce);
        },
        $$slots: { default: !0 }
      });
    };
    X(ht, (O) => {
      n(w) === "add" ? O(nt) : n(w) === "cancel" ? O(et, 1) : n(w) === "keys" && O(rt, 2);
    });
  }
  D(() => {
    Re = Lt(Ne, "", Re, { "padding-top": `${n(R) + 30}px` }), Ge = Lt(Pe, "", Ge, { height: `${n(K).height ?? ""}px` });
  }), Xu("y", () => n(S), (O) => _(S, O, !0)), fi("innerHeight", (O) => _(A, O, !0)), Q("pointermove", Pe, Ae), Hr(Pe, "clientWidth", (O) => _(k, O)), y(e, xe), wt();
}
Rt(["click", "pointermove"]);
var Lf = /* @__PURE__ */ P('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Of = /* @__PURE__ */ P('<div class="drive none svelte-n43wxv"> </div>'), Nf = /* @__PURE__ */ P('<p class="error svelte-n43wxv" role="alert"> </p>'), If = /* @__PURE__ */ P(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Df(e, t) {
  bt(t, !0);
  let r = ae(t, "error", 3, ""), a = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(
    null
    // until the first answer
  ), o = /* @__PURE__ */ V(!1), l = /* @__PURE__ */ V(""), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V(void 0);
  async function u() {
    _(s, (await On.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  xn(() => {
    u();
    const v = setInterval(u, 4e3);
    return () => clearInterval(v);
  });
  async function d() {
    _(o, !0), _(i, "");
    try {
      const v = (await On.pick()).path;
      v && (_(a, v, !0), await Ar(), n(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (v) {
      _(i, v.message, !0);
    } finally {
      _(o, !1);
    }
  }
  async function p(v) {
    _(l, v, !0), _(i, ""), await t.onscan(v), _(l, "");
  }
  co(e, {
    title: "Where are the new photos?",
    children: (v, g) => {
      var w = If(), x = h(Ve(w), 2);
      ct(
        x,
        17,
        () => n(s) ?? [],
        (B) => B.path,
        (B, G) => {
          var N = Lf(), W = h(f(N), 2), se = f(W), fe = f(se), oe = h(se, 2), ve = f(oe), $ = h(W, 2), _e = f($);
          D(
            (ke, le) => {
              N.disabled = !!n(l), ge(N, "title", n(G).path), L(fe, n(G).label || "Card"), L(ve, `${ke ?? ""} · ${le ?? ""} on it`), L(_e, n(l) === n(G).path ? "Starting…" : "Find new photos");
            },
            [
              () => os(n(G).path, 40),
              () => An(n(G).used)
            ]
          ), Q("click", N, () => p(n(G).path)), y(B, N);
        },
        (B) => {
          var G = Of(), N = f(G);
          D(() => L(N, n(s) ? "Put a card in and it will show up here." : "")), y(B, G);
        }
      );
      var m = h(x, 2), k = h(f(m), 2), S = f(k);
      Dl(S);
      var A = h(S, 2), R = f(A), M = h(A, 2);
      let C;
      var K = f(M);
      pn(M, (B) => _(c, B), () => n(c));
      var I = h(m, 2);
      {
        var z = (B) => {
          var G = Nf(), N = f(G);
          D(() => L(N, n(i) || r())), y(B, G);
        };
        X(I, (B) => {
          (n(i) || r()) && B(z);
        });
      }
      D(
        (B, G) => {
          ge(S, "title", n(a)), A.disabled = n(o), L(R, n(o) ? "Choosing…" : "Choose…"), C = Ie(M, 1, "menu", null, C, B), M.disabled = G, L(K, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), _t("submit", m, (B) => {
        B.preventDefault(), p(n(a));
      }), di(S, () => n(a), (B) => _(a, B)), Q("click", A, d), y(v, w);
    },
    $$slots: { default: !0 }
  }), wt();
}
Rt(["click"]);
var jf = /* @__PURE__ */ P('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), zf = /* @__PURE__ */ Rn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Ff = /* @__PURE__ */ P('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), qf = /* @__PURE__ */ P('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Bf = /* @__PURE__ */ P('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Hf = /* @__PURE__ */ P('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Kf = /* @__PURE__ */ P('<button class="menu">Cancel import</button>'), Yf = /* @__PURE__ */ P('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Uf = /* @__PURE__ */ P('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Wf = /* @__PURE__ */ P('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Gf(e, t) {
  bt(t, !0);
  const r = {
    finding: "Finding the photos",
    reading: "Checking them against your library",
    dates: "Reading when they were taken",
    previews: "Making previews",
    comparing: "Finding look-alikes",
    copying: "Copying into the library",
    arranging: "Arranging them in the grid",
    checking: "Checking everything arrived"
  }, a = [
    ["new", "new"],
    ["library", "already in the library"],
    ["turned_down", "turned down before"],
    ["repeat", "repeats of another"],
    ["unreadable", "could not be opened"]
  ], s = /* @__PURE__ */ j(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ j(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ j(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ j(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ j(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (w) => n(c) ? An(w) : st(w), d = /* @__PURE__ */ j(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), p = /* @__PURE__ */ j(() => n(d) > 0.05 ? id(n(l).left) : ""), v = /* @__PURE__ */ j(() => a.filter(([w]) => w === "new" || t.batch?.counts[w])), g = /* @__PURE__ */ j(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let w = /* @__PURE__ */ j(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    co(e, {
      get title() {
        return n(w);
      },
      children: (x, m) => {
        var k = Wf(), S = Ve(k), A = f(S), R = h(S, 2);
        {
          var M = (C) => {
            var K = Uf(), I = Ve(K);
            js(I, () => n(i), (ke) => {
              var le = jf();
              let J;
              var Y = f(le);
              let de;
              D(
                (re) => {
                  J = Ie(le, 1, "track svelte-1p70u5a", null, J, { unknown: t.running && !n(d) }), ge(le, "aria-label", r[n(o)[n(i)]]), ge(le, "aria-valuenow", re), de = Lt(Y, "", de, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), y(ke, le);
            });
            var z = h(I, 2), B = f(z), G = f(B), N = h(B, 2), W = f(N), se = h(z, 2);
            ct(se, 22, () => n(o), (ke) => ke, (ke, le, J) => {
              var Y = Ff();
              let de;
              var re = f(Y), we = f(re);
              {
                var Se = (be) => {
                  var ie = zf();
                  y(be, ie);
                };
                X(we, (be) => {
                  n(J) < n(i) && be(Se);
                });
              }
              var Ae = h(re);
              D(() => {
                ge(Y, "aria-current", n(J) === n(i) ? "step" : void 0), de = Ie(Y, 1, "svelte-1p70u5a", null, de, {
                  done: n(J) < n(i),
                  now: n(J) === n(i),
                  still: !t.running
                }), L(Ae, ` ${r[le] ?? ""}`);
              }), y(ke, Y);
            });
            var fe = h(se, 2);
            {
              var oe = (ke) => {
                var le = Bf(), J = f(le), Y = f(J), de = f(Y), re = h(Y), we = f(re), Se = h(J, 2);
                ct(Se, 17, () => n(v), ([Ae, be]) => Ae, (Ae, be) => {
                  var ie = /* @__PURE__ */ j(() => Ir(n(be), 2));
                  let pe = () => n(ie)[0], H = () => n(ie)[1];
                  var me = qf(), xe = f(me), Ye = f(xe), Ne = h(xe), Re = f(Ne);
                  D(
                    (Pe) => {
                      Ie(me, 1, so(pe()), "svelte-1p70u5a"), L(Ye, Pe), L(Re, H());
                    },
                    [
                      () => t.batch?.files ? st(t.batch.counts[pe()] ?? 0) : "–"
                    ]
                  ), y(Ae, me);
                }), D(
                  (Ae, be) => {
                    L(de, Ae), L(we, `found${be ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? st(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${An(t.batch.bytes)}` : ""
                  ]
                ), y(ke, le);
              };
              X(fe, (ke) => {
                n(s) || ke(oe);
              });
            }
            var ve = h(fe, 2);
            {
              var $ = (ke) => {
                var le = Hf(), J = h(f(le), 2);
                Q("click", J, function(...Y) {
                  t.onstop?.apply(this, Y);
                }), y(ke, le);
              }, _e = (ke) => {
                var le = Yf(), J = f(le);
                let Y;
                var de = f(J), re = h(J, 2);
                {
                  var we = (Ae) => {
                    var be = Kf();
                    Q("click", be, function(...ie) {
                      t.oncancel?.apply(this, ie);
                    }), y(Ae, be);
                  };
                  X(re, (Ae) => {
                    n(s) || Ae(we);
                  });
                }
                var Se = h(re, 2);
                D(
                  (Ae) => {
                    Y = Ie(J, 1, "svelte-1p70u5a", null, Y, Ae), L(de, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), Q("click", Se, function(...Ae) {
                  t.oncontinue?.apply(this, Ae);
                }), y(ke, le);
              };
              X(ve, (ke) => {
                t.running ? ke($) : ke(_e, -1);
              });
            }
            D(
              (ke) => {
                L(G, `${ke ?? ""} `), L(W, t.running ? n(p) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), y(C, K);
          };
          X(R, (C) => {
            t.running !== "drop" && C(M);
          });
        }
        D(
          (C) => {
            ge(S, "title", t.batch?.source), L(A, `${C ?? ""} `);
          },
          [
            () => t.batch ? os(t.batch.source, 72) : ""
          ]
        ), y(x, k);
      },
      $$slots: { default: !0 }
    });
  }
  wt();
}
Rt(["click"]);
var Xf = /* @__PURE__ */ P('<p class="quiet svelte-1aecffl"> </p>'), Vf = /* @__PURE__ */ P("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Jf = /* @__PURE__ */ P('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Zf(e, t) {
  bt(t, !0);
  let r = /* @__PURE__ */ V(null), a = /* @__PURE__ */ V("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ V(xt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ j(() => n(r)?.batch ?? null), i = /* @__PURE__ */ j(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      _(r, await On.status(), !0), _(a, "");
    } catch (x) {
      _(a, x.message, !0);
    }
  }
  async function u(x) {
    try {
      await x(), await c();
    } catch (m) {
      await c(), _(a, m.message, !0);
    }
  }
  Ct(() => {
    const x = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], m = { review: "Ready to review", done: "Photos added" }[n(i)];
    document.title = x ? `${x}…` : m ?? "Add photos";
  }), xn(() => {
    let x = 0;
    const m = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), x = setTimeout(m, n(r)?.running ? 600 : 5e3);
    };
    return m(), () => clearTimeout(x);
  });
  function d() {
    _(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var p = Vn(), v = Ve(p);
  {
    var g = (x) => {
      {
        let m = /* @__PURE__ */ j(() => n(r).error || n(a));
        Cf(x, {
          get batch() {
            return n(l);
          },
          onadd: () => u(On.add),
          oncancel: () => u(On.drop),
          get error() {
            return n(m);
          }
        });
      }
    }, w = (x) => {
      var m = Jf(), k = Ve(m);
      Ai(k, {});
      var S = h(k, 2), A = f(S);
      {
        var R = (z) => {
          var B = Xf(), G = f(B);
          D(() => L(G, n(a) || "Loading…")), y(z, B);
        }, M = (z) => {
          var B = Vf();
          y(z, B);
        }, C = (z) => {
          {
            let B = /* @__PURE__ */ j(() => n(a) || n(r).error);
            Df(z, {
              onscan: (G) => u(() => On.scan(G)),
              get error() {
                return n(B);
              }
            });
          }
        }, K = (z) => {
          Id(z, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, I = (z) => {
          {
            let B = /* @__PURE__ */ j(() => n(i) === "start" ? null : n(l)), G = /* @__PURE__ */ j(() => n(a) || n(r).error);
            Gf(z, {
              get batch() {
                return n(B);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(G);
              },
              onstop: () => u(On.stop),
              oncontinue: () => u(() => n(i) === "adding" ? On.add() : On.scan()),
              oncancel: () => u(On.drop)
            });
          }
        };
        X(A, (z) => {
          n(r) === null ? z(R) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? z(C, 2) : n(i) === "done" && !n(r).running ? z(K, 3) : z(I, -1) : z(M, 1);
        });
      }
      y(x, m);
    };
    X(v, (x) => {
      n(i) === "review" && !n(r).running ? x(g) : x(w, -1);
    });
  }
  y(e, p), wt();
}
const ia = "G:\\photos", Qo = [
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
    toRule: (e) => ({ column: "dir_segment", op: "=", value: e.key })
  },
  {
    id: 2,
    name: "file_type",
    title: "File type",
    blurb: "Every file type you are still keeping.",
    heading: ["extension", ""],
    label: (e) => e.key === "" ? "(no extension)" : e.key,
    picker: "File types",
    prompt: "Pick a file type",
    toRule: (e) => ({ column: "ext", op: "=", value: e.key })
  },
  {
    id: 3,
    name: "dimensions",
    title: "Image size",
    blurb: "Small images are mostly icons and web graphics. Each size includes all the smaller ones.",
    heading: ["long side", ""],
    label: (e) => e.key === "unknown" ? "unknown" : e.key.startsWith(">") ? `over ${e.key.slice(1)} px` : `${e.key.slice(2)} px or less`,
    // Bands are cumulative: one `long_edge <= N` rule takes the smaller ones too.
    picker: "Sizes",
    prompt: "Pick a size",
    toRule: (e) => e.key === "unknown" ? { column: "long_edge", op: "is null", value: null } : e.key === ">1024" ? { column: "long_edge", op: ">", value: 1024 } : { column: "long_edge", op: "<=", value: Number(e.key.replace("<=", "")) }
  },
  {
    id: 4,
    name: "exact_dimensions",
    title: "Exact size",
    blurb: "Screenshots share a few exact sizes, those of your screens and phones.",
    heading: ["width x height", ""],
    picker: "Exact sizes",
    prompt: "Pick a size",
    toRule: (e) => ({ column: "dims", op: "=", value: e.key })
  },
  {
    id: 5,
    name: "camera",
    title: "Camera information",
    blurb: "Sorts files by whether they say which camera took them. No rule is saved here, because messaging apps remove that information.",
    rule: !1,
    heading: ["camera", ""],
    label: (e) => e.key === "exif camera" ? "with camera info" : "without camera info",
    // No saved rule, but the rows still route into the sheet: that is the
    // ordering this screen exists to provide.
    picker: "Camera information",
    prompt: "Pick with or without",
    toRule: (e) => ({
      column: "camera",
      op: "=",
      value: e.key === "exif camera" ? 1 : 0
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
    toRule: (e, t) => ({
      column: "dir_under",
      op: "=",
      value: t ? `${ia}\\${t}\\${e.key}` : `${ia}\\${e.key}`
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
    toRule: (e) => ({ column: "dir_under", op: "=", value: e.key })
  }
];
function Ri(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = ia.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function uo(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function Qf(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const $o = { width: "wide", height: "tall", long_edge: "on the long side" };
function $a(e) {
  const { column: t, op: r, value: a } = e;
  if (t in $o)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${$o[t]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return t === "dir_segment" ? `Every folder named “${a}”` : t === "dir_under" ? `Everything in ${a}` : t === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function $f(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function Pi(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && $f(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const ja = (e, t = vn, r = vn, a = vn, s = vn) => {
  var o = ev(), l = f(o), i = f(l), c = h(l, 2), u = f(c), d = f(u), p = h(u, 2), v = f(p);
  D(
    (g, w) => {
      Ie(l, 1, so(t()), "svelte-1vgp6n7"), L(i, r()), L(d, g), L(v, w);
    },
    [
      () => a() === void 0 ? "…" : st(a()),
      () => a() === void 0 ? "" : An(s())
    ]
  ), y(e, o);
};
var ev = /* @__PURE__ */ P('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), tv = /* @__PURE__ */ P('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function nv(e, t) {
  bt(t, !0);
  let r = ae(t, "counts", 3, null), a = ae(t, "files", 3, null), s = ae(t, "filesAt", 3, null), o = ae(t, "stale", 3, !1), l = ae(t, "busy", 3, !1);
  const i = /* @__PURE__ */ j(() => a() === "loading");
  var c = tv(), u = f(c);
  let d;
  var p = h(f(u), 2), v = f(p);
  ja(v, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = h(v, 2);
  ja(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var w = h(u, 2), x = h(f(w), 2), m = f(x);
  let k;
  var S = f(m);
  ja(S, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var A = h(S, 2);
  ja(A, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var R = h(m, 2), M = f(R), C = h(x, 2);
  let K;
  var I = f(C);
  {
    var z = (W) => {
      var se = Zt("This can take half a minute.");
      y(W, se);
    }, B = (W) => {
      var se = Zt("Rules changed since this count. Recounting can take half a minute.");
      y(W, se);
    }, G = (W) => {
      var se = Zt();
      D(() => L(se, `Saved rules only, counted at ${s() ?? ""}.`)), y(W, se);
    }, N = (W) => {
      var se = Zt("Not counted yet.");
      y(W, se);
    };
    X(I, (W) => {
      n(i) ? W(z) : o() ? W(B, 1) : a() ? W(G, 2) : W(N, -1);
    });
  }
  D(() => {
    d = Ie(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = Ie(m, 1, "svelte-1vgp6n7", null, k, { outdated: o() || n(i) }), R.disabled = n(i), L(M, n(i) ? "Counting…" : "Recount"), K = Ie(C, 1, "svelte-1vgp6n7", null, K, { stale: o() });
  }), Q("click", R, function(...W) {
    t.onfiles?.apply(this, W);
  }), y(e, c), wt();
}
Rt(["click"]);
let el = "";
var rv = /* @__PURE__ */ P('<span class="badge"> </span>'), av = /* @__PURE__ */ P('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), sv = /* @__PURE__ */ P('<button class="link">Clear</button>'), ov = /* @__PURE__ */ P('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), lv = /* @__PURE__ */ P('<span class="n"> </span>'), iv = /* @__PURE__ */ P('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), cv = /* @__PURE__ */ P('<p class="quiet svelte-19tg5h7"> </p>'), uv = /* @__PURE__ */ P('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), dv = /* @__PURE__ */ P('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function fv(e, t) {
  bt(t, !0);
  let r = ae(t, "dimensions", 19, () => []), a = ae(t, "filters", 19, () => ({})), s = ae(t, "onfilter", 3, () => {
  });
  const o = 20, l = {
    kind: 0,
    year: 1,
    month: 1,
    camera: 2,
    lens: 2,
    ext: 2,
    root: 2,
    orient: 3,
    res: 3,
    size: 3,
    grade: 3,
    gps: 4,
    pair: 4,
    dup: 4,
    dated: 4
  }, i = (M) => {
    const [C, K] = [
      l[r()[M - 1]?.name],
      l[r()[M].name]
    ];
    return C !== void 0 && K !== void 0 && C !== K;
  };
  let c = /* @__PURE__ */ V(xt(el)), u = /* @__PURE__ */ V("");
  const d = (M) => a()[M] ?? [], p = /* @__PURE__ */ j(() => r().find((M) => M.name === n(c)) ?? r().find((M) => d(M.name).length > 0) ?? r().find((M) => M.options.length > 3) ?? // a list worth a look
  r()[0]), v = /* @__PURE__ */ j(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ j(() => (n(p)?.options ?? []).filter((M) => n(v).every((C) => M.label.toLowerCase().includes(C))));
  function w(M) {
    _(c, el = M, !0), _(u, "");
  }
  function x(M) {
    M.key !== "Escape" || !n(u) || (M.preventDefault(), M.stopPropagation(), _(u, ""));
  }
  function m(M) {
    const C = d(n(p).name);
    s()(n(p).name, C.includes(M) ? C.filter((K) => K !== M) : [...C, M]);
  }
  var k = dv(), S = f(k);
  ct(S, 23, r, (M) => M.name, (M, C, K, I) => {
    const z = /* @__PURE__ */ j(() => d(n(C).name).length);
    var B = av();
    let G;
    var N = f(B), W = f(N), se = h(N, 2);
    {
      var fe = (oe) => {
        var ve = rv(), $ = f(ve);
        D(() => L($, n(z))), y(oe, ve);
      };
      X(se, (oe) => {
        n(z) && oe(fe);
      });
    }
    D(
      (oe) => {
        G = Ie(B, 1, "item kind svelte-19tg5h7", null, G, oe), ge(B, "aria-selected", n(C) === n(p)), ge(B, "data-current", n(C) === n(p)), L(W, n(C).title);
      },
      [
        () => ({
          here: n(C) === n(p),
          starts: i(n(K))
        })
      ]
    ), Q("click", B, () => w(n(C).name)), y(M, B);
  });
  var A = h(S, 2);
  {
    var R = (M) => {
      var C = uv(), K = f(C), I = f(K), z = f(I), B = h(I, 2);
      {
        var G = (oe) => {
          var ve = sv();
          Q("click", ve, () => s()(n(p).name, [])), y(oe, ve);
        }, N = /* @__PURE__ */ j(() => d(n(p).name).length);
        X(B, (oe) => {
          n(N) && oe(G);
        });
      }
      var W = h(K, 2);
      {
        var se = (oe) => {
          var ve = ov();
          D(() => ge(ve, "aria-label", `Search ${n(p).title ?? ""}`)), Q("keydown", ve, x), di(ve, () => n(u), ($) => _(u, $)), y(oe, ve);
        };
        X(W, (oe) => {
          n(p).options.length > o && oe(se);
        });
      }
      var fe = h(W, 2);
      ct(
        fe,
        21,
        () => n(g),
        (oe) => oe.value,
        (oe, ve) => {
          const $ = /* @__PURE__ */ j(() => d(n(p).name).includes(n(ve).value));
          var _e = iv();
          let ke;
          var le = h(f(_e), 2), J = f(le), Y = h(le, 2);
          {
            var de = (re) => {
              var we = lv(), Se = f(we);
              D((Ae) => L(Se, Ae), [() => st(n(ve).count)]), y(re, we);
            };
            X(Y, (re) => {
              n(ve).count !== null && re(de);
            });
          }
          D(() => {
            ke = Ie(_e, 1, "item", null, ke, { on: n($) }), ge(_e, "aria-checked", n($)), ge(_e, "title", n(ve).label), L(J, n(ve).label);
          }), Q("click", _e, () => m(n(ve).value)), y(oe, _e);
        },
        (oe) => {
          var ve = cv(), $ = f(ve);
          D((_e) => L($, _e), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), y(oe, ve);
        }
      ), D(() => {
        ge(C, "aria-label", n(p).title), L(z, n(p).title);
      }), y(M, C);
    };
    X(A, (M) => {
      n(p) && M(R);
    });
  }
  y(e, k), wt();
}
Rt(["click", "keydown"]);
var vv = /* @__PURE__ */ P('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function za(e, t) {
  bt(t, !0);
  let r = ae(t, "left", 3, 0), a = /* @__PURE__ */ V(null);
  xn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = vv();
  let o;
  var l = f(s);
  ss(l, () => t.children), pn(s, (i) => _(a, i), () => n(a)), Bt(s, (i) => Ht?.(i)), D(() => {
    ge(s, "aria-label", t.label), o = Lt(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Q("keydown", s, function(...i) {
    mi?.apply(this, i);
  }), lr(1, s, () => la, () => ({ duration: 180 })), lr(2, s, () => la, () => ({ duration: 110 })), y(e, s), wt();
}
Rt(["keydown"]);
const Ci = "photos.stack", fo = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], bs = { on: !0, look: fo[0].value, level: null };
function hv(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...bs };
  }
  return t === null || typeof t != "object" ? { ...bs } : {
    on: t.on !== !1,
    look: fo.some((r) => r.value === t.look) ? t.look : bs.look,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function pv() {
  return hv(localStorage.getItem(Ci));
}
function tl({ on: e, look: t, level: r }) {
  const a = { on: e, look: t, level: r };
  return localStorage.setItem(Ci, JSON.stringify(a)), a;
}
function gv(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function nl(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var mv = /* @__PURE__ */ P('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), _v = /* @__PURE__ */ P('<button role="radio" data-item=""> </button>'), bv = /* @__PURE__ */ P('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), wv = /* @__PURE__ */ P('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), yv = /* @__PURE__ */ P('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), xv = /* @__PURE__ */ P('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), kv = /* @__PURE__ */ P('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Sv(e, t) {
  bt(t, !0);
  let r = ae(t, "offered", 3, null), a = ae(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ae(t, "none", 3, !1), o = ae(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ j(() => r()?.levels ?? []), i = /* @__PURE__ */ j(() => t.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ V(null);
  function u(A) {
    const R = { ...t.stacking, ...A };
    a().photos > 0 ? _(c, R, !0) : o()(R);
  }
  function d(A) {
    A !== n(i) && u({ level: A === r().default ? null : A });
  }
  var p = kv(), v = f(p), g = h(f(v), 2);
  let w;
  var x = h(v, 2);
  {
    var m = (A) => {
      var R = yv(), M = Ve(R), C = h(f(M), 2);
      ct(C, 21, () => fo, (G) => G.value, (G, N) => {
        var W = mv();
        let se;
        var fe = f(W), oe = h(fe);
        D(() => {
          se = Ie(W, 1, "look svelte-qfl0n1", null, se, { on: t.stacking.look === n(N).value }), ge(W, "aria-checked", t.stacking.look === n(N).value), Ie(fe, 1, `mini ${n(N).value ?? ""}`, "svelte-qfl0n1"), L(oe, ` ${n(N).label ?? ""}`);
        }), Q("click", W, () => o()({ ...t.stacking, look: n(N).value })), y(G, W);
      });
      var K = h(M, 2);
      {
        var I = (G) => {
          var N = bv(), W = h(f(N), 2);
          ct(W, 21, () => n(l), (se) => se.value, (se, fe) => {
            var oe = _v();
            let ve;
            var $ = f(oe);
            D(() => {
              ve = Ie(oe, 1, "segment svelte-qfl0n1", null, ve, { on: n(fe).value === n(i) }), ge(oe, "aria-checked", n(fe).value === n(i)), L($, n(fe).label);
            }), Q("click", oe, () => d(n(fe).value)), y(se, oe);
          }), y(G, N);
        };
        X(K, (G) => {
          n(l).length && G(I);
        });
      }
      var z = h(K, 2);
      {
        var B = (G) => {
          var N = wv();
          y(G, N);
        };
        X(z, (G) => {
          s() && G(B);
        });
      }
      y(A, R);
    };
    X(x, (A) => {
      t.stacking.on && A(m);
    });
  }
  var k = h(x, 2);
  {
    var S = (A) => {
      var R = xv(), M = f(R), C = f(M), K = h(M, 2), I = f(K), z = h(I, 2);
      D(
        (B) => L(C, `This clears your selection of ${B ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => st(a().photos)]
      ), Q("click", I, () => _(c, null)), Q("click", z, () => {
        const B = n(c);
        _(c, null), o()(B);
      }), y(A, R);
    };
    X(k, (A) => {
      n(c) && A(S);
    });
  }
  D(() => {
    ge(v, "aria-checked", t.stacking.on), w = Ie(g, 1, "switch", null, w, { on: t.stacking.on });
  }), Q("click", v, () => u({ on: !t.stacking.on })), y(e, p), wt();
}
Rt(["click"]);
var Ev = /* @__PURE__ */ P('<span class="badge"> </span>'), Tv = /* @__PURE__ */ P("Filters<!>", 1), Mv = /* @__PURE__ */ P('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Av = /* @__PURE__ */ P('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Rv = /* @__PURE__ */ P('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), Pv = /* @__PURE__ */ P('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Cv = /* @__PURE__ */ P('<button class="link svelte-zne36e">Clear all</button>'), Lv = /* @__PURE__ */ P("<div><!> <!></div>"), Ov = /* @__PURE__ */ P('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Nv = /* @__PURE__ */ P('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Iv = /* @__PURE__ */ P('<div class="under svelte-zne36e" data-col=""><button class="item" role="switch" data-item=""><span class="name">Day headings</span> <span aria-hidden="true"></span></button></div>'), Dv = /* @__PURE__ */ P('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), jv = /* @__PURE__ */ P('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), zv = /* @__PURE__ */ P('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Fv = /* @__PURE__ */ P('<button class="menu go">Stack these</button>'), qv = /* @__PURE__ */ P('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Bv = /* @__PURE__ */ P('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Hv = /* @__PURE__ */ P('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Kv = /* @__PURE__ */ P('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Yv(e, t) {
  bt(t, !0);
  const r = (ne, Ee = vn, Xe) => {
    let De = /* @__PURE__ */ Zs(() => lc(Xe?.(), !1));
    var Te = Mv();
    let Ce;
    var Ue = f(Te);
    {
      var $e = (Fe) => {
        var Ke = Zt();
        D(() => L(Ke, n(le))), y(Fe, Ke);
      }, tt = (Fe) => {
        var Ke = Tv(), mt = h(Ve(Ke));
        {
          var Tt = (St) => {
            var zt = Ev(), Xt = f(zt);
            D(() => L(Xt, n(J))), y(St, zt);
          };
          X(mt, (St) => {
            n(J) && St(Tt);
          });
        }
        y(Fe, Ke);
      }, je = (Fe) => {
        var Ke = Zt();
        D(() => L(Ke, i().on ? "Stacks" : "Stacks off")), y(Fe, Ke);
      };
      X(Ue, (Fe) => {
        Ee() === "sort" ? Fe($e) : Ee() === "filters" ? Fe(tt, 1) : Fe(je, -1);
      });
    }
    D(() => {
      Ce = Ie(Te, 1, "menu svelte-zne36e", null, Ce, { open: n(N) === Ee(), on: n(De) }), ge(Te, "aria-expanded", n(N) === Ee());
    }), Q("click", Te, (Fe) => ie(Ee(), Fe)), y(ne, Te);
  };
  let a = ae(t, "facets", 3, null), s = ae(t, "filters", 19, () => ({})), o = ae(t, "sort", 3, "newest"), l = ae(t, "byDay", 3, null), i = ae(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), c = ae(t, "total", 3, null), u = ae(t, "tiles", 3, null), d = ae(t, "stacked", 3, null), p = ae(t, "loading", 3, !1), v = ae(t, "day", 3, null), g = ae(t, "selecting", 3, !1), w = ae(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), x = ae(t, "onfilter", 3, () => {
  }), m = ae(t, "onsort", 3, () => {
  }), k = ae(t, "onbyday", 3, () => {
  }), S = ae(t, "onstack", 3, () => {
  }), A = ae(t, "onclear", 3, () => {
  }), R = ae(t, "onday", 3, () => {
  }), M = ae(t, "onleaveday", 3, () => {
  }), C = ae(t, "onselecting", 3, () => {
  }), K = ae(t, "oncopy", 3, () => {
  }), I = ae(t, "ondeselect", 3, () => {
  }), z = ae(t, "onstackthese", 3, null), B = ae(t, "fixing", 3, !1), G = ae(t, "ontriage", 3, () => {
  }), N = /* @__PURE__ */ V(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), W = /* @__PURE__ */ V(null), se = /* @__PURE__ */ V(0), fe = /* @__PURE__ */ V(null);
  const oe = /* @__PURE__ */ j(() => u() ?? c()), ve = /* @__PURE__ */ j(() => i().on ? d() ?? 0 : 0), $ = ({ options: ne }) => ne.length > 1 || ne.length === 1 && ne[0].count < a().total, _e = /* @__PURE__ */ j(() => (a()?.dimensions ?? []).filter((ne) => $(ne) || s()[ne.name]?.length)), ke = /* @__PURE__ */ j(() => a()?.sorts ?? []), le = /* @__PURE__ */ j(() => n(ke).find((ne) => ne.value === o())?.label ?? o()), J = /* @__PURE__ */ j(() => Object.values(s()).reduce((ne, Ee) => ne + Ee.length, 0)), Y = /* @__PURE__ */ j(() => n(_e).flatMap((ne) => (s()[ne.name] ?? []).map((Ee) => ({
    dimension: ne.name,
    value: Ee,
    title: ne.title,
    label: ne.options.find((Xe) => Xe.value === Ee)?.label ?? String(Ee)
  }))));
  function de(ne) {
    x()(ne.dimension, s()[ne.dimension].filter((Ee) => Ee !== ne.value));
  }
  let re = /* @__PURE__ */ V(!1);
  const we = /* @__PURE__ */ j(() => n(N) === "filters" ? n(re) : n(Y).length > 0), Se = { sort: 216, filters: 540, stacks: 304, more: 176 }, Ae = /* @__PURE__ */ j(() => Math.min(Se[n(N)] ?? 0, n(se))), be = /* @__PURE__ */ j(() => Math.max(0, Math.min((n(fe)?.offsetLeft ?? 0) - 13, n(se) - n(Ae))));
  function ie(ne, Ee) {
    _(fe, Ee.currentTarget, !0), _(re, n(Y).length > 0), _(N, n(N) === ne ? "" : ne, !0);
  }
  function pe() {
    _(N, ""), n(fe)?.focus({ preventScroll: !0 });
  }
  function H(ne) {
    ne.key === "Escape" && n(N) && pe();
  }
  function me(ne) {
    n(N) && !ne.target.closest(".popover, [aria-haspopup]") && _(N, "");
  }
  function xe(ne) {
    n(N) && !ne.target.closest(".popover, [aria-haspopup]") && _(N, "");
  }
  Ct(() => {
    v()?.day, _(N, "");
  }), xn(() => {
    const ne = new ResizeObserver(([Ee]) => {
      const Xe = Math.round(Ee.borderBoxSize?.[0]?.blockSize ?? Ee.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Xe + "px");
    });
    return ne.observe(n(W)), () => {
      ne.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Ye = Kv();
  _t("keydown", an, H), _t("pointerdown", an, me), _t("focusin", an, xe);
  var Ne = Ve(Ye), Re = f(Ne), Pe = f(Re);
  let Ge;
  var Ze = f(Pe), Qe = f(Ze), We = f(Qe), ft = h(Qe, 2), Pt = f(ft), kt = h(ft, 2);
  {
    var lt = (ne) => {
      var Ee = Av(), Xe = h(Ve(Ee), 2), De = f(Xe), Te = h(Xe, 2), Ce = f(Te);
      D(
        (Ue) => {
          L(De, Ue), L(Ce, n(ve) === 1 ? "stack" : "stacks");
        },
        [() => st(n(ve))]
      ), y(ne, Ee);
    };
    X(kt, (ne) => {
      n(ve) && ne(lt);
    });
  }
  Bt(Pe, (ne) => Ht?.(ne));
  var it = h(Re, 2), ht = f(it);
  let nt;
  var et = f(ht);
  {
    var rt = (ne) => {
      var Ee = Rv(), Xe = Ve(Ee), De = f(Xe), Te = h(Xe, 2), Ce = f(Te), Ue = h(Ce, 2), $e = f(Ue), tt = h(Ue, 2), je = h(Te, 2), Fe = f(je);
      r(Fe, () => "stacks", () => !i().on);
      var Ke = h(Fe, 2);
      Ws(Ke, {}), D(
        (mt, Tt, St) => {
          ge(Ce, "title", mt), Ce.disabled = !v().previous, L($e, Tt), ge(tt, "title", St), tt.disabled = !v().next;
        },
        [
          () => v().previous ? Er(v().previous) : "No earlier photos",
          () => Er(v().day),
          () => v().next ? Er(v().next) : "No later photos"
        ]
      ), Q("click", De, () => M()()), Q("click", Ce, () => R()(v().previous)), Q("click", tt, () => R()(v().next)), y(ne, Ee);
    }, O = (ne) => {
      var Ee = Ov(), Xe = Ve(Ee), De = f(Xe);
      r(De, () => "sort");
      var Te = h(De, 2);
      r(Te, () => "filters", () => n(J) > 0);
      var Ce = h(Te, 2);
      r(Ce, () => "stacks", () => !i().on);
      var Ue = h(Ce, 2);
      let $e;
      var tt = h(Ue, 2);
      {
        var je = (St) => {
          var zt = Lv();
          let Xt;
          var en = f(zt);
          ct(en, 17, () => n(Y), (Et) => Et.dimension + " " + Et.value, (Et, Mt) => {
            var ee = Pv(), Le = f(ee), Be = f(Le);
            D(() => {
              ge(ee, "title", `${n(Mt).title ?? ""}: ${n(Mt).label ?? ""}`), ge(ee, "aria-label", `Remove ${n(Mt).title ?? ""}: ${n(Mt).label ?? ""}`), L(Be, n(Mt).label);
            }), Q("click", ee, () => de(n(Mt))), y(Et, ee);
          });
          var yt = h(en, 2);
          {
            var Kt = (Et) => {
              var Mt = Cv();
              Q("click", Mt, () => A()()), y(Et, Mt);
            };
            X(yt, (Et) => {
              n(Y).length > 1 && Et(Kt);
            });
          }
          D(() => Xt = Ie(zt, 1, "chips svelte-zne36e", null, Xt, { waiting: !n(we) })), y(St, zt);
        };
        X(tt, (St) => {
          (n(Y).length || n(we)) && St(je);
        });
      }
      var Fe = h(Xe, 2), Ke = f(Fe);
      Ws(Ke, {});
      var mt = h(Ke, 2);
      let Tt;
      D(() => {
        $e = Ie(Ue, 1, "menu svelte-zne36e", null, $e, { on: g() }), ge(Ue, "aria-checked", g()), Tt = Ie(mt, 1, "menu round svelte-zne36e", null, Tt, { open: n(N) === "more" }), ge(mt, "aria-expanded", n(N) === "more");
      }), Q("click", Ue, () => C()(!g())), Q("click", mt, (St) => ie("more", St)), y(ne, Ee);
    };
    X(et, (ne) => {
      v() ? ne(rt) : ne(O, -1);
    });
  }
  Bt(ht, (ne) => Ht?.(ne));
  var b = h(ht, 2);
  {
    var F = (ne) => {
      za(ne, {
        label: "Sort",
        get left() {
          return n(be);
        },
        get width() {
          return n(Ae);
        },
        children: (Ee, Xe) => {
          var De = Dv(), Te = Ve(De);
          ct(Te, 23, () => n(ke), ($e) => $e.value, ($e, tt, je) => {
            var Fe = Nv();
            let Ke;
            var mt = f(Fe), Tt = f(mt);
            D(() => {
              Ke = Ie(Fe, 1, "item svelte-zne36e", null, Ke, {
                pair: n(je) > 0 && n(je) % 2 === 0,
                on: n(tt).value === o()
              }), ge(Fe, "aria-checked", n(tt).value === o()), ge(Fe, "data-current", n(tt).value === o()), L(Tt, n(tt).label);
            }), Q("click", Fe, () => {
              m()(n(tt).value), pe();
            }), y($e, Fe);
          });
          var Ce = h(Te, 2);
          {
            var Ue = ($e) => {
              var tt = Iv(), je = f(tt), Fe = h(f(je), 2);
              let Ke;
              D(() => {
                ge(je, "aria-checked", l()), Ke = Ie(Fe, 1, "switch", null, Ke, { on: l() });
              }), Q("click", je, () => k()(!l())), y($e, tt);
            };
            X(Ce, ($e) => {
              l() !== null && $e(Ue);
            });
          }
          y(Ee, De);
        },
        $$slots: { default: !0 }
      });
    }, ce = (ne) => {
      za(ne, {
        label: "Filters",
        get left() {
          return n(be);
        },
        get width() {
          return n(Ae);
        },
        children: (Ee, Xe) => {
          fv(Ee, {
            get dimensions() {
              return n(_e);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return x();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Me = (ne) => {
      za(ne, {
        label: "Stacks",
        get left() {
          return n(be);
        },
        get width() {
          return n(Ae);
        },
        children: (Ee, Xe) => {
          {
            let De = /* @__PURE__ */ j(() => a()?.stacking), Te = /* @__PURE__ */ j(() => !p() && c() !== null && c() === u());
            Sv(Ee, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(De);
              },
              get selected() {
                return w();
              },
              get none() {
                return n(Te);
              },
              get onstack() {
                return S();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, ze = (ne) => {
      za(ne, {
        label: "More",
        get left() {
          return n(be);
        },
        get width() {
          return n(Ae);
        },
        children: (Ee, Xe) => {
          var De = jv(), Te = f(De), Ce = h(Te, 2);
          Q("click", Te, () => location.assign("/add")), Q("click", Ce, () => G()()), y(Ee, De);
        },
        $$slots: { default: !0 }
      });
    };
    X(b, (ne) => {
      n(N) === "sort" ? ne(F) : n(N) === "filters" ? ne(ce, 1) : n(N) === "stacks" ? ne(Me, 2) : n(N) === "more" && ne(ze, 3);
    });
  }
  pn(Ne, (ne) => _(W, ne), () => n(W));
  var Oe = h(Ne, 2);
  {
    var He = (ne) => {
      var Ee = Hv(), Xe = f(Ee);
      {
        var De = (Ce) => {
          var Ue = qv(), $e = Ve(Ue), tt = f($e), je = f(tt), Fe = h(tt, 2), Ke = f(Fe), mt = h(Fe, 2);
          {
            var Tt = (yt) => {
              var Kt = zv(), Et = h(Ve(Kt), 2), Mt = f(Et), ee = h(Et, 2), Le = f(ee);
              D(
                (Be) => {
                  L(Mt, Be), L(Le, w().stacks === 1 ? "stack" : "stacks");
                },
                [() => st(w().stacks)]
              ), y(yt, Kt);
            };
            X(mt, (yt) => {
              w().stacks && yt(Tt);
            });
          }
          var St = h($e, 2);
          {
            var zt = (yt) => {
              var Kt = Fv();
              D(() => Kt.disabled = B()), Q("click", Kt, () => z()()), y(yt, Kt);
            };
            X(St, (yt) => {
              z() && yt(zt);
            });
          }
          var Xt = h(St, 2), en = h(Xt, 2);
          D(
            (yt) => {
              L(je, yt), L(Ke, w().photos === 1 ? "photo" : "photos");
            },
            [() => st(w().photos)]
          ), Q("click", Xt, () => K()()), Q("click", en, () => I()()), y(Ce, Ue);
        }, Te = (Ce) => {
          var Ue = Bv(), $e = h(Ve(Ue), 2);
          Q("click", $e, () => C()(!1)), y(Ce, Ue);
        };
        X(Xe, (Ce) => {
          w().photos ? Ce(De) : Ce(Te, -1);
        });
      }
      Bt(Ee, (Ce) => Ht?.(Ce)), lr(1, Ee, () => Qa, () => ({ duration: 180 })), lr(2, Ee, () => Qa, () => ({ duration: 120 })), y(ne, Ee);
    };
    X(Oe, (ne) => {
      g() && !v() && ne(He);
    });
  }
  D(
    (ne) => {
      Ge = Ie(Pe, 1, "glass lifts tally svelte-zne36e", null, Ge, { paired: i().on, loading: p() }), ge(Pe, "aria-busy", p()), L(We, ne), L(Pt, n(oe) === 1 ? "photo" : "photos"), nt = Ie(ht, 1, "glass lifts bar svelte-zne36e", null, nt, { chipped: n(we) });
    },
    [() => n(oe) === null ? "…" : st(n(oe))]
  ), Hr(it, "clientWidth", (ne) => _(se, ne)), y(e, Ye), wt();
}
Rt(["click"]);
const Uv = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], rl = "That photo is no longer in the library.", al = "The file for that photo is not where it should be.", Wv = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": rl,
  "/api/reveal 404": rl,
  "/api/reveal 403": al,
  "/api/reveal 409": al
};
function Gv(e) {
  const t = String(e), [, r, a] = t.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = Uv.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: Wv[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(t) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Xv(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function Vv(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (C) => Math.sqrt(C) * 120, easing: l = Xv } = a, i = getComputedStyle(e), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var p = Jv(e), v = e.clientWidth / r.width / p, g = e.clientHeight / r.height / p, w = t.left + t.width * u, x = t.top + t.height * d, m = r.left + r.width * u, k = r.top + r.height * d, S = (w - m) * v, A = (x - k) * g, R = t.width / r.width, M = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + A * A)) : o,
    easing: l,
    css: (C, K) => {
      var I = K * S, z = K * A, B = C + K * R, G = C + K * M;
      return `transform: ${c} translate(${I}px, ${z}px) scale(${B}, ${G});`;
    }
  };
}
function Jv(e) {
  if ("currentCSSZoom" in e)
    return (
      /** @type {number} */
      e.currentCSSZoom
    );
  for (var t = e, r = 1; t !== null; )
    r *= +getComputedStyle(t).zoom, t = /** @type {Element | null} */
    t.parentElement;
  return r;
}
function Zv(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function Qv(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function $v(e) {
  return { action: "remove", photos: [e.s] };
}
function eh(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function th(e) {
  return e?.endsWith("-alone") ?? !1;
}
const rn = 4, Jn = 220, nh = 340, es = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, rh = 3;
function vo(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (es[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function _r(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function ah(e, t, r, a, s, o) {
  let l = t;
  for (; l < e.length; ) {
    let i = l, c = 0, u = 0, d = 1 / 0;
    for (; i < e.length && (c += _r(e[i]), u += _r(e[i]) * vo(o, e[i]), i++, d = (r - rn * (i - l - 1) + u) / c, !(d <= Jn)); )
      ;
    if (d > Jn && !a) break;
    s(l, i, Math.round(d > nh ? Jn : d)), l = i;
  }
  return l;
}
const ho = 28, Gs = 34, sh = 24, oh = 160, Li = 300, lh = (e) => Math.min(oh, e * 0.3), ih = 4, sl = 64, po = 8;
function In(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; r && s <= t + po && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
function ma(e, t, r, a, s, o) {
  let l = 0, i = 0;
  for (let u = t; u < r; u++)
    l += _r(e[u]), i += _r(e[u]) * vo(o, e[u]);
  const c = rn * (r - t - 1) + (ho - rn) * (a - 1);
  return (s - c + i) / l;
}
function ch(e) {
  return e > Li ? 2 + 2 * (1 - Jn / e) : 0.1 + 3 * (e / Jn - 1) ** 2;
}
function ol(e, t, r) {
  const a = [{ cost: 0, from: 0, height: 0 }];
  for (let o = 1; o <= e; o++) {
    a[o] = { cost: 1 / 0, from: o - 1, height: 0 };
    for (let l = o - 1; l >= 0; l--) {
      const i = r(l, o);
      if (i < t && l < o - 1) break;
      const c = a[l].cost + ch(i);
      c < a[o].cost && (a[o] = { cost: c, from: l, height: i });
    }
  }
  const s = [];
  for (let o = e; o > 0; o = a[o].from) s.unshift({ from: a[o].from, to: o, height: a[o].height });
  return s;
}
function uh(e, t, r, a, s, o, l) {
  const i = a ? e.length : e.length - po, c = (p, v, g) => {
    const w = g > Li;
    s(p, v, Math.round(w ? Jn : g), w);
  }, u = lh(r);
  let d = t;
  for (; d < i; ) {
    const p = [];
    let v = d, g = !0;
    for (; v < i && v - d < sl; ) {
      const S = In(e, v, l), A = v > 0 && In(e, v - 1, l) === S;
      let R = v + 1;
      for (; R < i && In(e, R, l) === S; ) R++;
      if (A || ma(e, v, R, 1, r, o) < u) break;
      if (R === i && !a) {
        g = !1;
        break;
      }
      p.push({ from: v, to: R }), v = R;
    }
    if (p.length) {
      if (!g || v === i && !a) return d;
      const S = ol(p.length, u, (A, R) => ma(e, p[A].from, p[R - 1].to, R - A, r, o));
      v - d >= sl && v < i && S.length > 2 && (S.length -= 2);
      for (const A of S) c(p[A.from].from, p[A.to - 1].to, A.height);
      d = p[S[S.length - 1].to - 1].to;
      continue;
    }
    if (!g) return d;
    const w = In(e, d, l);
    let x = d + 1;
    for (; x < i && In(e, x, l) === w; ) x++;
    let m = 0;
    for (let S = d; S < x; S++) m += _r(e[S]) * Jn;
    for (; m > r * ih; ) {
      let S = d + 1;
      for (; S < x && ma(e, d, S, 1, r, o) > Jn; ) S++;
      for (c(d, S, ma(e, d, S, 1, r, o)); d < S; d++) m -= _r(e[d]) * Jn;
    }
    if (x === i && !a) return d;
    const k = d;
    for (const S of ol(x - k, u, (A, R) => ma(e, k + A, k + R, 1, r, o)))
      c(k + S.from, k + S.to, S.height);
    d = x;
  }
  return d;
}
function Oi(e, t, r, a, s, o, l = null) {
  const i = e[e.length - 1];
  let c = i ? i.top + i.height + rn : 0;
  return (l ? uh : ah)(t, r, a, s, (d, p, v, g = !1) => {
    const w = [];
    for (let m = d; l && m < p; m++) {
      const k = In(t, m, l), S = m > 0 ? In(t, m - 1, l) : void 0;
      k !== S && w.push({ at: m, day: k, month: S === void 0 || k?.slice(0, 7) !== S?.slice(0, 7) });
    }
    const x = w.length ? Gs + (d > 0 ? sh : 0) : 0;
    e.push({ top: c + x, height: v, from: d, to: p, lead: x, loose: g, days: w }), c += x + v + rn;
  }, o, l);
}
function ca(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    l > e.from && e.days?.some((d) => d.at === l) && (o += ho - rn);
    const i = vo(a, t[l]), c = Math.round(_r(t[l]) * (e.height - i)), u = l === e.to - 1 && !e.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + rn;
  }
  return s;
}
function dh(e, t, r, a) {
  if (!e.days.length) return [];
  const s = ca(e, t, r, a);
  return e.days.map((o, l) => {
    const i = s[o.at - e.from], c = e.days[l + 1], u = c ? s[c.at - e.from].x - ho / 2 : r;
    return { ...o, x: i.x, w: u - i.x, top: e.top - Gs, height: Gs };
  });
}
function fh(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function Xs(e, t) {
  return es[e] ? fh(t, es[e].steps.length) : [];
}
function Ni(e, t, r, a) {
  const { steps: s, lean: o } = es[e], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / r, p = (v) => ({ y: -v - a * (1 - d) / 2, s: d });
    return { rest: p(i), open: p(i + rh * (u + 1) / t) };
  });
}
function ws(e, t, r, a, s) {
  const o = Kn(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = e[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of ca(c, t, r, s))
        c.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function Kn(e, t, r) {
  if (!e.length) return null;
  let a = 0, s = e.length - 1;
  for (; a < s; ) {
    const l = a + s >> 1;
    e[l].top + e[l].height < t ? a = l + 1 : s = l;
  }
  const o = a;
  for (s = e.length - 1; a < s; ) {
    const l = a + s + 1 >> 1;
    e[l].top <= r ? a = l : s = l - 1;
  }
  return [o, Math.max(o, a)];
}
const vh = 25;
function ll(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = _r(o) * r;
    s + rn + l > t && (a.push([]), s = -rn), a.at(-1).push(l), s += rn + l;
  }
  return a;
}
function il(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(_r)));
  const o = (d) => {
    const p = ll(e, t, d).length;
    return p * d + rn * (p - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < vh && a < s; d++) {
    const p = (a + s) / 2;
    o(p) ? a = p : s = p;
  }
  const l = ll(e, t, a), i = (d) => d.reduce((p, v) => p + v, 0) + rn * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (r - l.length * a - rn * (l.length - 1)) / 2;
  return l.flatMap((d, p) => {
    let v = c;
    return d.map((g) => {
      const w = {
        x: Math.round(v),
        y: Math.round(u + p * (a + rn)),
        w: Math.round(g),
        h: Math.round(a)
      };
      return v += g + rn, w;
    });
  });
}
function cl(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function hh(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const ys = (e) => {
  var t = ph();
  y(e, t);
};
var ph = /* @__PURE__ */ Rn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), gh = /* @__PURE__ */ P('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), mh = /* @__PURE__ */ P('<button class="picture svelte-5g1i2z" type="button"><!></button>'), _h = /* @__PURE__ */ P('<div class="picture svelte-5g1i2z"><!></div>'), bh = /* @__PURE__ */ P('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), wh = /* @__PURE__ */ P('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), yh = /* @__PURE__ */ P('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), xh = /* @__PURE__ */ P("<div><!> <!></div>"), kh = /* @__PURE__ */ P('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Sh = /* @__PURE__ */ P('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Eh = /* @__PURE__ */ P('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Th = /* @__PURE__ */ P('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Mh = /* @__PURE__ */ P('<button class="reset svelte-5g1i2z" type="button"> </button>'), Ah = /* @__PURE__ */ P('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Rh(e, t) {
  bt(t, !0);
  const r = (ee, Le = vn) => {
    var Be = gh(), dt = Ve(Be), Ft = h(dt, 2);
    let tn;
    D(
      (kn) => {
        ge(dt, "src", `/t/${Le().s ?? ""}.webp`), ge(Ft, "src", `/d/${Le().s ?? ""}.webp`), ge(Ft, "decoding", n($) >= 0 ? "sync" : "async"), tn = Ie(Ft, 1, "svelte-5g1i2z", null, tn, kn);
      },
      [() => ({ loaded: n(W).has(Le().id) })]
    ), _t("load", Ft, () => _(W, new Set(n(W)).add(Le().id), !0)), y(ee, Be);
  };
  let a = ae(t, "frames", 19, () => []), s = ae(t, "cover", 3, null), o = ae(t, "origin", 3, null), l = ae(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = ae(t, "caption", 3, async () => null), c = ae(t, "onsameday", 3, null), u = ae(t, "name", 3, null), d = ae(t, "onfix", 3, () => {
  }), p = ae(t, "fixing", 3, !1), v = ae(t, "still", 3, !1), g = ae(t, "back", 3, !1), w = ae(t, "forward", 3, !1), x = ae(t, "onstep", 3, () => {
  }), m = ae(t, "onreveal", 3, () => {
  }), k = ae(t, "onclose", 3, () => {
  }), S = /* @__PURE__ */ V(xt(document.documentElement.clientWidth)), A = /* @__PURE__ */ V(xt(document.documentElement.clientHeight));
  const R = 84, M = 44, C = /* @__PURE__ */ j(() => n(S) < 640), K = /* @__PURE__ */ j(() => n(C) ? 64 : 28), I = /* @__PURE__ */ j(() => n(C) ? 12 : 72), z = /* @__PURE__ */ j(() => a().length > 1), B = /* @__PURE__ */ j(() => n(z) ? `${a().length} photos in this stack` : "One photo"), G = /* @__PURE__ */ j(() => a().findIndex((ee) => ee.id === s()));
  let N = /* @__PURE__ */ V(null), W = /* @__PURE__ */ V(xt(/* @__PURE__ */ new Set()));
  const se = /* @__PURE__ */ j(() => Math.max(0, n(S) - n(I) * 2)), fe = /* @__PURE__ */ j(() => Math.max(0, n(A) - n(K) - R)), oe = /* @__PURE__ */ j(() => il(a(), n(se), n(fe)));
  let ve = /* @__PURE__ */ V(null);
  const $ = /* @__PURE__ */ j(() => hh(a(), n(ve))), _e = /* @__PURE__ */ j(() => n(oe).map((ee, Le) => Le === n($) ? il([a()[Le]], n(se), n(fe))[0] : ee)), ke = /* @__PURE__ */ j(() => n($) >= 0 ? `${n($) + 1} of ${a().length}` : `${a().length} photos`), le = /* @__PURE__ */ j(() => a()[n($) >= 0 ? n($) : Math.max(0, n(G))]);
  function J(ee, Le, Be) {
    const dt = ee.id === s() || Be === n($) ? o() : l().get(ee.id);
    return dt ? cl(
      {
        x: dt.left - n(I),
        y: dt.top - n(de) - n(K),
        w: dt.width,
        h: dt.height
      },
      Le
    ) : null;
  }
  let Y = window.scrollY, de = /* @__PURE__ */ V(0);
  Ct(() => {
    o(), Y = window.scrollY;
  });
  let re = /* @__PURE__ */ V(null);
  const we = /* @__PURE__ */ j(() => n(le)?.id);
  Ct(() => {
    const ee = n(we);
    let Le = !0;
    const Be = setTimeout(
      async () => {
        const dt = await i()(ee);
        Le && _(re, dt, !0);
      },
      90
    );
    return () => {
      Le = !1, clearTimeout(Be);
    };
  });
  const Se = 220, Ae = 110, be = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ie = /* @__PURE__ */ V(null), pe = null, H = 0;
  const me = (ee) => n(N)?.querySelectorAll(".frame")[ee];
  function xe() {
    pe?.cancel(), pe = null, _(ie, null);
  }
  async function Ye(ee, Le) {
    const Be = n(N).querySelector(".frames").getBoundingClientRect(), dt = me(ee).getBoundingClientRect();
    if (xe(), _(ve, Le, !0), be() || (_(ie, a()[ee].id, !0), await Ar(), !n(
      N
      // closed meanwhile
    ))) return;
    const Ft = {
      x: dt.left - Be.left,
      y: dt.top - Be.top,
      w: dt.width,
      h: dt.height
    }, tn = me(ee)?.animate({ transform: [cl(Ft, n(_e)[ee]) ?? "none", "none"] }, {
      duration: Se,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!tn) return xe();
    pe = tn, tn.onfinish = () => pe === tn && xe();
  }
  let Ne = !1;
  function Re(ee, Le) {
    n(kt) || (Ne = Le, Ye(ee, { id: a()[ee].id, at: ee }), n(N).focus({ preventScroll: !0 }));
  }
  async function Pe() {
    const ee = n($);
    await Ye(ee, null), Ne && n(N) && me(ee)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function Ge(ee) {
    const Le = n($) + ee;
    Le < 0 || Le >= a().length || (xe(), _(ve, { id: a()[Le].id, at: Le }, !0));
  }
  Ct(() => {
    n($), a().length < 2 && _(ve, null), Ar().then(() => {
      document.activeElement === document.body && n(N)?.focus({ preventScroll: !0 });
    });
  });
  const Ze = 1600;
  let Qe = /* @__PURE__ */ V(!1), We = 0;
  function ft() {
    _(Qe, !1), clearTimeout(We), We = setTimeout(() => _(Qe, !0), Ze);
  }
  const Pt = 220;
  let kt = /* @__PURE__ */ V(!1), lt = 0;
  function it() {
    n(kt) || (xe(), _(de, window.scrollY - Y), _(kt, !0), lt = setTimeout(k(), Pt));
  }
  function ht(ee, Le = !1) {
    if (n(kt)) return;
    if (n($) < 0) {
      x()(ee, Le);
      return;
    }
    const Be = performance.now();
    Le && Be - H < Ae || (H = Be, Ge(ee));
  }
  function nt(ee) {
    const Le = [...n(N).querySelectorAll("button:not(:disabled)")].filter((Ft) => Ft.checkVisibility({ visibilityProperty: !0 })), Be = Le.indexOf(document.activeElement), dt = Be >= 0 || document.activeElement === n(N);
    (ee.shiftKey ? Be > 0 : dt && Be < Le.length - 1) || (ee.preventDefault(), Le.at(ee.shiftKey ? -1 : 0)?.focus());
  }
  function et(ee) {
    if (!(ee.altKey || ee.ctrlKey || ee.metaKey)) {
      if (ee.key === "Tab") {
        nt(ee);
        return;
      }
      if (ee.key === "Escape") {
        n($) >= 0 && !n(kt) ? Pe() : it();
        return;
      }
      if ((ee.key === "Enter" || ee.key === " ") && ee.target === n(N)) {
        if (ee.preventDefault(), ee.repeat || !n(z)) return;
        n($) >= 0 ? Pe() : Re(Math.max(0, n(G)), !1);
        return;
      }
      ee.key !== "ArrowLeft" && ee.key !== "ArrowRight" || (ee.preventDefault(), ht(ee.key === "ArrowLeft" ? -1 : 1, ee.repeat));
    }
  }
  function rt(ee) {
    ee.button !== 0 || !n(N).contains(ee.target) || ee.target.closest(".frame, .lane, .actions") || it();
  }
  xn(() => (n(N)?.focus(), ft(), () => {
    pe?.cancel(), clearTimeout(We), clearTimeout(lt);
  }));
  var O = Ah();
  _t("keydown", an, et), _t("pointerdown", an, rt), _t("pointermove", an, ft);
  let b;
  Lt(O, "", {}, { "--leave": "220ms" });
  var F = f(O);
  let ce, Me;
  ct(F, 31, a, (ee) => ee.id, (ee, Le, Be) => {
    var dt = xh();
    let Ft, tn;
    var kn = f(dt);
    {
      var T = (he) => {
        var ue = mh(), qe = f(ue);
        r(qe, () => n(Le)), D(() => ge(ue, "aria-label", n(Be) === n($) ? "Back to the whole stack" : `Enlarge photo ${n(Be) + 1} of ${a().length}${n(Be) === n(G) ? ", the cover" : ""}`)), Q("click", ue, (pt) => n(Be) === n($) ? Pe() : Re(n(Be), pt.detail === 0)), y(he, ue);
      }, q = (he) => {
        var ue = _h(), qe = f(ue);
        r(qe, () => n(Le)), y(he, ue);
      };
      X(kn, (he) => {
        n(z) ? he(T) : he(q, -1);
      });
    }
    var U = h(kn, 2);
    {
      var te = (he) => {
        var ue = yh();
        let qe;
        var pt = f(ue);
        {
          var Yt = (cn) => {
            var En = bh(), wr = f(En);
            ys(wr), y(cn, En);
          }, qt = (cn) => {
            var En = wh(), wr = f(En);
            ys(wr), Q("click", En, () => d()("cover", n(Le))), y(cn, En);
          };
          X(pt, (cn) => {
            n(Be) === n(G) ? cn(Yt) : cn(qt, -1);
          });
        }
        var Sn = h(pt, 2);
        D(() => qe = Ie(ue, 1, "tools svelte-5g1i2z", null, qe, {
          small: n(_e)[n(Be)].w < 264,
          tiny: n(_e)[n(Be)].w < 130
        })), Q("click", Sn, () => d()("remove", n(Le))), y(he, ue);
      };
      X(U, (he) => {
        n(z) && u() && he(te);
      });
    }
    D(
      (he, ue) => {
        Ft = Ie(dt, 1, "frame svelte-5g1i2z", null, Ft, he), tn = Lt(dt, "", tn, ue);
      },
      [
        () => ({
          cover: n(Be) === n(G),
          large: n(Be) === n($),
          top: n(Le).id === n(ie),
          flies: n(Be) === n(G) || l().has(n(Le).id) || n(kt) && n(Be) === n($)
        }),
        () => ({
          left: `${n(_e)[n(Be)].x ?? ""}px`,
          top: `${n(_e)[n(Be)].y ?? ""}px`,
          width: `${n(_e)[n(Be)].w ?? ""}px`,
          height: `${n(_e)[n(Be)].h ?? ""}px`,
          "--flight": J(n(Le), n(_e)[n(Be)], n(Be))
        })
      ]
    ), zu(dt, () => Vv, () => ({ duration: n($) >= 0 || be() ? 0 : 220 })), y(ee, dt);
  });
  var ze = h(F, 2);
  let Oe;
  var He = f(ze);
  {
    var ne = (ee) => {
      var Le = kh(), Be = f(Le);
      D(() => L(Be, n(ke))), y(ee, Le);
    };
    X(He, (ee) => {
      n(z) && ee(ne);
    });
  }
  var Ee = h(He, 2), Xe = f(Ee), De = h(Ee, 2);
  {
    var Te = (ee) => {
      var Le = Sh(), Be = Ve(Le);
      let dt;
      var Ft = f(Be);
      ys(Ft);
      var tn = h(Ft, 1, !0), kn = h(Be, 2), T = f(kn);
      D(() => {
        dt = Ie(Be, 1, "crown svelte-5g1i2z", null, dt, { on: n($) === n(G) }), ge(Be, "aria-disabled", n($) === n(G)), L(tn, n($) === n(G) ? "Cover" : "Make cover"), L(T, n(C) ? "Take out" : "Take out of stack");
      }), Q("click", Be, () => n($) !== n(G) && d()("cover", n(le))), Q("click", kn, () => d()("remove", n(le))), y(ee, Le);
    }, Ce = (ee) => {
      var Le = Eh(), Be = h(f(Le)), dt = f(Be);
      D(
        (Ft) => {
          Le.disabled = !n(re)?.day, L(dt, Ft);
        },
        [() => n(re)?.day ? st(n(re).count) : ""]
      ), Q("click", Le, () => c()(s())), y(ee, Le);
    };
    X(De, (ee) => {
      n($) >= 0 && u() ? ee(Te) : c() && ee(Ce, 1);
    });
  }
  var Ue = h(De, 2);
  {
    var $e = (ee) => {
      var Le = Th();
      D(() => ge(Le, "title", n(z) && n($) < 0 ? "Show the cover in its folder" : null)), Q("click", Le, () => m()(n(le))), y(ee, Le);
    };
    X(Ue, (ee) => {
      n(C) && n($) >= 0 || ee($e);
    });
  }
  var tt = h(Ue, 2);
  {
    var je = (ee) => {
      var Le = Mh(), Be = f(Le);
      D(() => L(Be, n(z) ? "Reset stack" : "Put back in stack")), Q("click", Le, () => d()("reset")), y(ee, Le);
    }, Fe = /* @__PURE__ */ j(() => n($) < 0 && u() && (n(z) || th(u())));
    X(tt, (ee) => {
      n(Fe) && ee(je);
    });
  }
  Bt(ze, (ee) => Ht?.(ee));
  var Ke = h(ze, 2);
  let mt, Tt;
  var St = f(Ke);
  Bt(St, (ee) => Ht?.(ee));
  var zt = h(Ke, 2);
  let Xt, en;
  var yt = f(zt);
  Bt(yt, (ee) => Ht?.(ee));
  var Kt = h(zt, 2);
  let Et;
  var Mt = f(Kt);
  Bt(Mt, (ee) => Ht?.(ee)), pn(O, (ee) => _(N, ee), () => n(N)), D(
    (ee) => {
      b = Ie(O, 1, "glass pane svelte-5g1i2z", null, b, {
        resting: n(Qe),
        leaving: n(kt),
        still: v(),
        fixing: p()
      }), ge(O, "aria-label", n(B)), ce = Ie(F, 1, "frames svelte-5g1i2z", null, ce, { one: n($) >= 0, moving: n(ie) !== null }), Me = Lt(F, "", Me, { inset: `${n(K) ?? ""}px ${n(I) ?? ""}px 84px` }), Oe = Ie(ze, 1, "glass actions svelte-5g1i2z", null, Oe, { narrow: n(C) }), L(Xe, ee), mt = Ie(Ke, 1, "lane svelte-5g1i2z", null, mt, { narrow: n(C) }), Tt = Lt(Ke, "", Tt, {
        width: "44px",
        left: `${(n(C) ? n(I) : (n(I) - M) / 2) ?? ""}px`
      }), ge(St, "title", `${n($) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ge(St, "aria-label", n($) >= 0 ? "Previous in this stack" : "Previous"), St.disabled = n($) >= 0 ? n($) === 0 : !g(), Xt = Ie(zt, 1, "lane svelte-5g1i2z", null, Xt, { narrow: n(C) }), en = Lt(zt, "", en, {
        width: "44px",
        right: `${(n(C) ? n(I) : (n(I) - M) / 2) ?? ""}px`
      }), ge(yt, "title", `${n($) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ge(yt, "aria-label", n($) >= 0 ? "Next in this stack" : "Next"), yt.disabled = n($) >= 0 ? n($) === a().length - 1 : !w(), Et = Lt(Kt, "", Et, {
        width: "44px",
        right: `${(n(C) ? n(I) : (n(I) - M) / 2) ?? ""}px`
      }), ge(Mt, "title", n($) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(re)?.day ? Er(n(re).day, n(C) ? "short" : "long") : ""
    ]
  ), Q("click", St, () => ht(-1)), Q("click", yt, () => ht(1)), Q("click", Mt, it), Hr(O, "clientWidth", (ee) => _(S, ee)), Hr(O, "clientHeight", (ee) => _(A, ee)), y(e, O), wt();
}
Rt(["click"]);
var Ph = /* @__PURE__ */ P('<span class="err svelte-uzy12d"> </span>'), Ch = /* @__PURE__ */ P('<span class="muted svelte-uzy12d"> </span>'), Lh = /* @__PURE__ */ P(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), Oh = /* @__PURE__ */ P('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function Nh(e, t) {
  bt(t, !0);
  let r = /* @__PURE__ */ V(null), a = /* @__PURE__ */ V(!1), s = /* @__PURE__ */ V(null);
  async function o() {
    _(a, !0), _(s, null);
    try {
      _(r, await Nt.probe(), !0);
    } catch (v) {
      _(s, String(v), !0);
    } finally {
      _(a, !1);
    }
  }
  var l = Oh(), i = f(l), c = f(i), u = h(i, 2);
  {
    var d = (v) => {
      var g = Ph(), w = f(g);
      D(() => L(w, n(s))), y(v, g);
    }, p = (v) => {
      var g = Vn(), w = Ve(g);
      {
        var x = (k) => {
          var S = Ch(), A = f(S);
          D(
            (R) => L(A, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${R ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), y(k, S);
        }, m = (k) => {
          var S = Lh(), A = f(S), R = f(A), M = h(A, 2), C = f(M);
          D(
            (K) => {
              L(R, K), L(C, n(r).command);
            },
            [() => st(n(r).worklist)]
          ), y(k, S);
        };
        X(w, (k) => {
          n(r).worklist === 0 ? k(x) : k(m, -1);
        });
      }
      y(v, g);
    };
    X(u, (v) => {
      n(s) ? v(d) : n(r) && v(p, 1);
    });
  }
  D(() => {
    i.disabled = n(a), L(c, n(a) ? "Checking…" : "Check for unmeasured files");
  }), Q("click", i, o), y(e, l), wt();
}
Rt(["click"]);
var Ih = /* @__PURE__ */ P("<button> </button>"), Dh = /* @__PURE__ */ P('<p class="bad svelte-1xjbga"> </p>'), jh = /* @__PURE__ */ P('<p class="muted svelte-1xjbga"> </p>'), zh = /* @__PURE__ */ Rn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), Fh = /* @__PURE__ */ Rn('<path d="m4 4 8 8M12 4l-8 8"></path>'), qh = /* @__PURE__ */ Rn('<circle cx="8" cy="8"></circle>'), Bh = /* @__PURE__ */ P('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), Hh = /* @__PURE__ */ P('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), Kh = /* @__PURE__ */ P(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), Yh = /* @__PURE__ */ P('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function Uh(e, t) {
  bt(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(!1), o = /* @__PURE__ */ V(null), l = /* @__PURE__ */ V(null), i = /* @__PURE__ */ V(null);
  const c = /* @__PURE__ */ j(() => n(a)?.state === "running"), u = /* @__PURE__ */ j(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ j(() => n(a)?.steps.find((Y) => Y.state === "failed"));
  Ct(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function p() {
    try {
      const Y = await Nt.rebuildStatus();
      _(a, Y, !0), _(o, null), Y.state === "done" && Y.started_at !== n(i) && (_(i, Y.started_at, !0), t.oncomplete?.());
    } catch (Y) {
      _(o, String(Y), !0);
    }
  }
  xn(() => {
    p();
  }), Ct(() => {
    if (!n(c)) return;
    const Y = setInterval(p, 700);
    return () => clearInterval(Y);
  });
  async function v() {
    _(s, !0), _(o, null);
    try {
      _(a, await Nt.rebuild(), !0);
    } catch (Y) {
      _(o, String(Y), !0);
    }
  }
  var g = Yh(), w = Ve(g), x = f(w), m = f(x), k = h(x, 2);
  {
    var S = (Y) => {
      var de = Ih();
      let re;
      var we = f(de);
      D(() => {
        re = Ie(de, 1, "link svelte-1xjbga", null, re, { bad: n(a).state === "failed" }), L(we, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), Q("click", de, () => _(s, !0)), y(Y, de);
    };
    X(k, (Y) => {
      n(a) && n(a).state !== "idle" && Y(S);
    });
  }
  var A = h(w, 2), R = f(A), M = f(R), C = f(M), K = h(M, 2);
  {
    var I = (Y) => {
      var de = Dh(), re = f(de);
      D(() => L(re, n(o))), y(Y, de);
    };
    X(K, (Y) => {
      n(o) && Y(I);
    });
  }
  var z = h(K, 2), B = f(z);
  {
    var G = (Y) => {
      var de = Zt();
      D(() => L(de, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y(Y, de);
    }, N = (Y) => {
      var de = Zt("The grid now matches your rules.");
      y(Y, de);
    }, W = (Y) => {
      var de = Zt("This can take a few minutes. You can close this and it carries on.");
      y(Y, de);
    };
    X(B, (Y) => {
      n(a)?.state === "failed" ? Y(G) : n(a)?.state === "done" ? Y(N, 1) : n(c) && Y(W, 2);
    });
  }
  var se = h(z, 2);
  {
    var fe = (Y) => {
      var de = jh(), re = f(de);
      D(() => L(re, n(a).error)), y(Y, de);
    };
    X(se, (Y) => {
      n(a)?.state === "failed" && Y(fe);
    });
  }
  var oe = h(se, 2);
  ct(oe, 21, () => n(a)?.steps ?? [], Un, (Y, de) => {
    var re = Hh(), we = f(re), Se = f(we), Ae = f(Se);
    {
      var be = (Ze) => {
        var Qe = zh();
        y(Ze, Qe);
      }, ie = (Ze) => {
        var Qe = Fh();
        y(Ze, Qe);
      }, pe = (Ze) => {
        var Qe = qh();
        D(() => ge(Qe, "r", n(de).state === "running" ? 4 : 2)), y(Ze, Qe);
      };
      X(Ae, (Ze) => {
        n(de).state === "done" ? Ze(be) : n(de).state === "failed" ? Ze(ie, 1) : Ze(pe, -1);
      });
    }
    var H = h(we, 2), me = f(H), xe = h(me), Ye = f(xe), Ne = h(H, 2), Re = f(Ne), Pe = h(Ne, 2);
    {
      var Ge = (Ze) => {
        var Qe = Bh(), We = h(f(Qe), 2), ft = f(We);
        D(
          (Pt) => {
            Qe.open = n(de).state === "failed", L(ft, Pt);
          },
          [() => n(de).log.join(`
`)]
        ), y(Ze, Qe);
      };
      X(Pe, (Ze) => {
        n(de).log.length && Ze(Ge);
      });
    }
    D(() => {
      Ie(re, 1, so(n(de).state), "svelte-1xjbga"), L(me, r[n(de).name] ?? n(de).name), L(Ye, `, ${n(de).state ?? ""}`), L(Re, n(de).seconds === null ? "" : n(de).seconds + " s");
    }), y(Y, re);
  });
  var ve = h(oe, 2);
  {
    var $ = (Y) => {
      var de = Kh(), re = h(f(de), 6), we = f(re);
      D(() => L(we, `python -m photolib.restore_state ${n(u) ?? ""}`)), y(Y, de);
    };
    X(ve, (Y) => {
      n(u) && Y($);
    });
  }
  var _e = h(ve, 2), ke = f(_e), le = f(ke), J = h(ke, 2);
  Dl(J), pn(A, (Y) => _(l, Y), () => n(l)), D(() => {
    x.disabled = n(c), L(m, n(c) ? "Applying…" : "Apply to grid"), L(C, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), L(le, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), Q("click", x, v), _t("close", A, () => _(s, !1)), Q("click", A, (Y) => Y.target === n(l) && _(s, !1)), Q("click", J, () => _(s, !1)), y(e, g), wt();
}
Rt(["click"]);
var Wh = /* @__PURE__ */ P('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), ul = /* @__PURE__ */ P("<option> </option>"), Gh = /* @__PURE__ */ P('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), Xh = /* @__PURE__ */ P('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function Vh(e, t) {
  bt(t, !0);
  let r = ae(t, "candidate", 3, null), a = ae(t, "saving", 3, !1), s = ae(t, "counts", 3, null), o = ae(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), p = /* @__PURE__ */ j(() => r() ? i[r().column] ?? ["="] : ["="]), v = /* @__PURE__ */ j(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ j(() => (r()?.decision ?? "exclude") === "exclude"), w = /* @__PURE__ */ j(() => {
    if (!s())
      return o() ? "Counting…" : n(g) ? "Excludes these files." : "Keeps these files.";
    const R = s().candidate_excluded_paths - s().excluded_paths, M = An(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!R) return "Changes nothing with your current rules.";
    const C = `${st(Math.abs(R))} ${Math.abs(R) === 1 ? "file" : "files"} (${M})`;
    return R > 0 ? `Excludes ${C} more.` : `Brings back ${C}.`;
  });
  function x(R, M) {
    const C = { ...r(), [R]: M };
    if (R === "column") {
      const K = i[M] ?? ["="];
      K.includes(C.op) || (C.op = K[0]), C.value = d.has(M) ? 0 : "";
    }
    R === "op" && M === "is null" && (C.value = null), R === "value" && d.has(C.column) && (C.value = Number(M) || 0), t.onedit(C);
  }
  var m = Vn(), k = Ve(m);
  {
    var S = (R) => {
      var M = Wh(), C = f(M), K = f(C), I = h(C, 2);
      D((z) => L(K, `Showing ${z ?? ""}.`), [() => $a(r()).toLowerCase()]), Q("click", I, function(...z) {
        t.onclear?.apply(this, z);
      }), y(R, M);
    }, A = (R) => {
      var M = Xh(), C = f(M), K = f(C), I = f(K);
      I.value = I.__value = "exclude";
      var z = h(I);
      z.value = z.__value = "include";
      var B;
      Da(K);
      var G = h(K, 2);
      ct(G, 21, () => l, Un, (ie, pe) => {
        var H = ul(), me = f(H), xe = {};
        D(() => {
          L(me, c[n(pe)]), xe !== (xe = n(pe)) && (H.value = (H.__value = n(pe)) ?? "");
        }), y(ie, H);
      });
      var N;
      Da(G);
      var W = h(G, 2);
      ct(W, 21, () => n(p), Un, (ie, pe) => {
        var H = ul(), me = f(H), xe = {};
        D(() => {
          L(me, u[n(pe)]), xe !== (xe = n(pe)) && (H.value = (H.__value = n(pe)) ?? "");
        }), y(ie, H);
      });
      var se;
      Da(W);
      var fe = h(W, 2);
      {
        var oe = (ie) => {
          var pe = Gh();
          D(() => Vr(pe, r().value ?? "")), Q("input", pe, (H) => x("value", H.currentTarget.value)), y(ie, pe);
        };
        X(fe, (ie) => {
          n(v) && ie(oe);
        });
      }
      var ve = h(fe, 2), $ = f(ve);
      $.value = $.__value = "end";
      var _e = h($);
      _e.value = _e.__value = "0";
      var ke;
      Da(ve);
      var le = h(C, 2), J = f(le), Y = f(J), de = f(Y), re = h(Y, 2), we = f(re), Se = h(J, 2), Ae = f(Se), be = h(Se, 2);
      D(
        (ie, pe, H) => {
          B !== (B = r().decision ?? "exclude") && (K.value = (K.__value = r().decision ?? "exclude") ?? "", ya(K, r().decision ?? "exclude")), N !== (N = r().column) && (G.value = (G.__value = r().column) ?? "", ya(G, r().column)), se !== (se = r().op) && (W.value = (W.__value = r().op) ?? "", ya(W, r().op)), ke !== (ke = ie) && (ve.value = (ve.__value = ie) ?? "", ya(ve, ie)), L(de, n(w)), ge(re, "title", pe), L(we, H), Se.disabled = a(), L(Ae, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Qf(r()),
          () => $a(r())
        ]
      ), Q("change", K, (ie) => x("decision", ie.currentTarget.value)), Q("change", G, (ie) => x("column", ie.currentTarget.value)), Q("change", W, (ie) => x("op", ie.currentTarget.value)), Q("change", ve, (ie) => x("at", ie.currentTarget.value)), Q("click", Se, function(...ie) {
        t.onconfirm?.apply(this, ie);
      }), Q("click", be, function(...ie) {
        t.onclear?.apply(this, ie);
      }), y(R, M);
    };
    X(k, (R) => {
      r() && t.screen.rule === !1 ? R(S) : r() && R(A, 1);
    });
  }
  y(e, m), wt();
}
Rt(["click", "change", "input"]);
var Jh = /* @__PURE__ */ P('<span class="svelte-aof9c2"> </span>'), Zh = /* @__PURE__ */ P('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), Qh = /* @__PURE__ */ P('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), $h = /* @__PURE__ */ P('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function ep(e, t) {
  bt(t, !0);
  let r = ae(t, "rules", 19, () => []), a = ae(t, "unmatched", 3, null), s = ae(t, "busy", 3, !1);
  var o = $h(), l = f(o), i = h(f(l));
  {
    var c = (x) => {
      var m = Jh(), k = f(m);
      D(() => L(k, r().length)), y(x, m);
    };
    X(i, (x) => {
      r().length && x(c);
    });
  }
  var u = h(l, 2), d = f(u), p = h(u, 2), v = f(p);
  ct(v, 19, r, (x) => x.id, (x, m, k) => {
    var S = Zh(), A = f(S), R = f(A), M = h(A, 2), C = f(M), K = h(M, 2);
    let I;
    var z = f(K), B = h(K, 2), G = f(B), N = h(B, 2), W = f(N), se = h(W, 2), fe = h(se, 2);
    D(
      (oe, ve, $) => {
        L(R, n(k) + 1), ge(M, "title", n(m).predicate), L(C, oe), I = Ie(K, 1, "dec svelte-aof9c2", null, I, { exclude: n(m).decision === "exclude" }), L(z, n(m).decision === "exclude" ? "Exclude" : "Keep"), L(G, `${ve ?? ""} files · ${$ ?? ""}`), W.disabled = s() || n(k) === 0, ge(W, "aria-label", `Move rule ${n(k) + 1} up`), se.disabled = s() || n(k) === r().length - 1, ge(se, "aria-label", `Move rule ${n(k) + 1} down`), fe.disabled = s(), ge(fe, "aria-label", `Delete rule ${n(k) + 1}`);
      },
      [
        () => $a(n(m).term),
        () => st(n(m).paths),
        () => An(n(m).bytes)
      ]
    ), Q("click", W, () => t.onmove(n(m), n(k) - 1)), Q("click", se, () => t.onmove(n(m), n(k) + 1)), Q("click", fe, () => t.ondelete(n(m))), y(x, S);
  });
  var g = h(v, 2);
  {
    var w = (x) => {
      var m = Qh(), k = h(f(m), 6), S = f(k);
      D((A, R) => L(S, `${A ?? ""} files · ${R ?? ""}`), [
        () => st(a().paths),
        () => An(a().bytes)
      ]), y(x, m);
    };
    X(g, (x) => {
      a() && x(w);
    });
  }
  D(() => L(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), y(e, o), wt();
}
Rt(["click"]);
function ts(e) {
  return e.k ?? e.s;
}
function Gr(e) {
  const t = e.m ?? [e];
  return {
    key: ts(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function tp(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || np(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function np(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function dl(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function xs(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function rp(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function ap(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${Ii(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Ii(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function sp(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return ap(e) + `
` + r;
}
function op() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(l, i, c, u, d = null) {
      (l[0] !== e[0] || l.length < r || i !== a || c !== s || d !== o) && (t = [], r = 0, a = i, s = c, o = d), e = l, !(a <= 0) && (r = Oi(t, e, r, a, u, s, o));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(l) {
      const i = Kn(t, l, l);
      return i ? In(e, t[i[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (l) => (l.days ?? []).filter((i) => i.month).map((i) => ({ day: i.day, top: l.top - l.lead }))
    ),
    /** The row an item is in. */
    rowOf: (l) => t[Di(t, l)],
    /** The first item whose whole row is below `y`. */
    firstBelow(l) {
      const i = Kn(t, l, l);
      if (!i) return -1;
      const c = t[i[0]];
      return (c.top < l ? t[i[0] + 1] ?? c : c).from;
    },
    step: (l, i, c, u) => lp({ rows: t, items: e, width: a, look: s }, l, i, c, u)
  };
}
function Di(e, t) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= t ? r = s + 1 : a = s;
  }
  return r;
}
function lp({ rows: e, items: t, width: r, look: a }, s, o, l, i = null) {
  const c = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Di(e, s);
  let p;
  if (o === "ArrowUp") p = d - 1;
  else if (o === "ArrowDown") p = d + 1;
  else if (o === "PageUp") p = Math.min(d - 1, m(e[d].top - l));
  else if (o === "PageDown") p = Math.max(d + 1, m(e[d].top + l));
  else return null;
  const v = ca(e[d], t, r, a)[s - e[d].from], g = i ?? v.x + v.w / 2;
  if (p < 0 || p >= e.length) return { at: s, goal: g };
  const w = (k) => Math.max(k.x - g, g - k.x - k.w, 0);
  return { at: ca(e[p], t, r, a).reduce(
    (k, S) => w(S) < w(k) ? S : k
  ).index, goal: g };
  function m(k) {
    return Kn(e, k, k)[0];
  }
}
function ip(e, t) {
  const r = e.map(({ day: i, top: c }, u) => ({ day: i, top: c, tall: Math.max(1, (e[u + 1]?.top ?? t) - c) })).filter((i) => i.day), a = r.map((i) => Math.log(i.tall)), s = Math.min(...a), o = Math.max(...a) - s || 1, l = [];
  return r.forEach(({ day: i, top: c }, u) => {
    const d = i.slice(0, 4);
    l.at(-1)?.year !== d && l.push({ year: d, months: Array(12).fill(null) }), l.at(-1).months[Number(i.slice(5, 7)) - 1] = { day: i, top: c, much: (a[u] - s) / o };
  }), l;
}
function cp(e, t) {
  const r = e.months.map((s, o) => ({ one: s, at: o })).filter(({ one: s }) => s), a = t < 0 ? ({ one: s }) => s.top : ({ at: s }) => Math.abs(s - t);
  return r.reduce((s, o) => a(o) < a(s) ? o : s).one;
}
var up = /* @__PURE__ */ P("<i></i>"), dp = /* @__PURE__ */ P('<div><span class="year svelte-13u5rpl"> </span> <!></div>'), fp = /* @__PURE__ */ P('<div class="glass popover menu svelte-13u5rpl" role="presentation"><div class="grid svelte-13u5rpl" role="presentation"></div></div>'), vp = /* @__PURE__ */ P('<div class="dates svelte-13u5rpl" aria-hidden="true"><div class="edge svelte-13u5rpl" role="presentation"></div> <div role="presentation"><strong class="svelte-13u5rpl"> </strong> <span class="muted svelte-13u5rpl"> </span></div> <!></div>');
function hp(e, t) {
  bt(t, !0);
  let r = ae(t, "months", 19, () => []), a = ae(t, "hidden", 3, !1);
  const s = 700, o = 110, l = 260, i = 24, c = 58, u = 12;
  let d = /* @__PURE__ */ V(
    null
    // the day it was when the month last changed; null is undated
  ), p = /* @__PURE__ */ V(!1), v = /* @__PURE__ */ V(!1), g = /* @__PURE__ */ V(null), w = /* @__PURE__ */ V(null), x = !1;
  const m = /* @__PURE__ */ j(() => n(v) ? ip(r(), document.documentElement.scrollHeight) : []), k = /* @__PURE__ */ j(() => n(g)?.day ?? n(d)), S = /* @__PURE__ */ j(() => nd(n(k))), A = /* @__PURE__ */ j(() => n(k)?.slice(0, 7) ?? "none");
  function R() {
    const J = t.dayAt(window.scrollY);
    return J !== void 0 && J?.slice(0, 7) !== n(d)?.slice(0, 7) && _(d, J, !0), J !== void 0;
  }
  xn(() => {
    let J = 0;
    const Y = () => {
      clearTimeout(J), window.scrollY > 0 && R() && _(p, !0);
    }, de = () => {
      clearTimeout(J), J = setTimeout(() => _(p, !1), s);
    };
    return window.addEventListener("scroll", Y, { passive: !0 }), window.addEventListener("scrollend", de), () => {
      clearTimeout(J), clearTimeout(M), window.removeEventListener("scroll", Y), window.removeEventListener("scrollend", de);
    };
  });
  let M = 0;
  function C(J) {
    clearTimeout(M), !(n(v) || r().length < 2) && (M = setTimeout(
      () => {
        R(), _(v, !0);
      },
      J
    ));
  }
  function K() {
    x || (clearTimeout(M), _(g, null), M = setTimeout(() => _(v, !1), l));
  }
  function I(J) {
    if (!n(
      v
      // on its way out
    )) return;
    const Y = n(w).getBoundingClientRect(), de = Math.max(0, Math.min(n(m).length - 1, Math.floor((J.clientY - Y.top) / i))), re = Math.floor((J.clientX - Y.left - c) / u);
    _(g, cp(n(m)[de], re), !0);
  }
  function z(J) {
    J.button === 0 && (J.preventDefault(), J.currentTarget.setPointerCapture(J.pointerId), x = !0, I(J), n(g) && window.scrollTo(0, n(g).top));
  }
  function B(J) {
    const Y = n(g);
    I(J), x && n(g) && n(g) !== Y && window.scrollTo(0, n(g).top);
  }
  function G(J) {
    x = !1, J.pointerType !== "mouse" && K();
  }
  var N = vp(), W = f(N), se = h(W, 2);
  let fe;
  var oe = f(se), ve = f(oe), $ = h(oe, 2), _e = f($);
  Bt(se, (J) => Ht?.(J));
  var ke = h(se, 2);
  {
    var le = (J) => {
      var Y = fp(), de = f(Y);
      ct(de, 21, () => n(m), (re) => re.year, (re, we) => {
        var Se = dp();
        let Ae;
        var be = f(Se), ie = f(be), pe = h(be, 2);
        ct(pe, 17, () => n(we).months, Un, (H, me) => {
          var xe = up();
          let Ye, Ne;
          D(
            (Re) => {
              Ye = Ie(xe, 1, "svelte-13u5rpl", null, Ye, Re), Ne = Lt(xe, "", Ne, { "--much": n(me)?.much ?? 0 });
            },
            [
              () => ({
                none: !n(me),
                here: n(me)?.day.startsWith(n(A))
              })
            ]
          ), y(H, xe);
        }), D(
          (H) => {
            Ae = Ie(Se, 1, "row svelte-13u5rpl", null, Ae, H), L(ie, n(we).year);
          },
          [() => ({ here: n(A).startsWith(n(we).year) })]
        ), y(re, Se);
      }), pn(de, (re) => _(w, re), () => n(w)), Bt(Y, (re) => Ht?.(re)), _t("pointerenter", Y, () => C(0)), _t("pointerleave", Y, K), Q("pointerdown", de, z), Q("pointermove", de, B), Q("pointerup", de, G), _t("pointercancel", de, G), lr(1, Y, () => la, () => ({ duration: 180 })), lr(2, Y, () => la, () => ({ duration: 110 })), y(J, Y);
    };
    X(ke, (J) => {
      n(v) && J(le);
    });
  }
  D(() => {
    ge(N, "hidden", a()), fe = Ie(se, 1, "glass month svelte-13u5rpl", null, fe, { shown: n(p) || n(v) }), L(ve, n(S).name), L(_e, n(S).year);
  }), _t("pointerenter", W, () => C(o)), _t("pointerleave", W, K), _t("pointerenter", se, () => C(0)), _t("pointerleave", se, K), y(e, N), wt();
}
Rt(["pointerdown", "pointermove", "pointerup"]);
const Qr = 256, fl = Qr * Qr / 2, Xr = 256, pp = 128, gp = 64, vl = 2, mp = 2, _p = 5e3, bp = 8, wp = 16, yp = 4, xp = 5, hl = 1, ks = 13, kp = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, Sp = 3, Ep = 12, Tp = `#version 300 es
layout(location=0) in vec4 box;
layout(location=1) in vec4 look; // u scale, v scale, layer, radius
layout(location=2) in vec3 flat_;
layout(location=3) in vec2 card; // how deep in its stack, -1 if in none; how much is drawn
uniform vec2 size;
uniform float spread; // above 0, shadows are being drawn and not photographs
out vec3 at;
out vec2 spot;
flat out vec2 extent;
flat out float radius;
flat out vec3 colour;
flat out float deep;
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  // A shadow is only seen on the cards above, so the foot of the box casts none.
  float tall = spread > 0.0 ? min(card.y, look.w * 2.0) : card.y;
  vec2 p = mix(box.xy - spread, box.xy + vec2(box.z, tall) + spread, corner);
  vec2 clip = p / size;
  gl_Position = vec4(clip.x * 2.0 - 1.0, 1.0 - clip.y * 2.0, 0.0, 1.0);
  if (spread > 0.0 && card.x < 0.0) gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
  spot = p - box.xy - box.zw * 0.5;
  at = vec3(spot / box.zw * look.xy + 0.5, look.z);
  deep = card.x;
  extent = box.zw * 0.5;
  radius = look.w;
  colour = flat_;
}`, Mp = `#version 300 es
precision mediump float;
precision mediump sampler2DArray;
uniform sampler2DArray sheet;
in vec3 at;
in highp vec2 spot;
flat in highp vec2 extent;
flat in float radius;
flat in vec3 colour;
flat in float deep;
uniform highp float spread;
uniform highp float px; // a CSS pixel
uniform highp vec3 drops[2];
uniform vec3 shadow;
uniform vec4 rim;
uniform float shine;
uniform float dim;
uniform float frame;
out vec4 ink;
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
    return;
  }
  float cover = clamp(0.5 - edge, 0.0, 1.0);
  vec3 c = at.z < 0.0 ? colour : texture(sheet, at).rgb;
  if (deep >= 0.0) {
    if (frame > 0.0) c = mix(c, vec3(0.965, 0.957, 0.937), clamp(0.5 + edge + frame, 0.0, 1.0));
    c = mix(c, vec3(1.0), shine * clamp(0.5 + outside(spot - vec2(0.0, px)), 0.0, 1.0));
    c *= 1.0 - dim * deep;
  }
  ink = vec4(c * cover, cover);
}`;
function Ap(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Rp(e, t, r, a, s) {
  const o = s ? r - t * (1 + hl) : t * hl;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function Pp(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, Tp], [e.FRAGMENT_SHADER, Mp]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function Cp(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? Pp(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), v = [];
  let g = 0, w = !1, x = !1;
  a.useProgram(o);
  const m = (be) => a.getUniformLocation(o, be), k = m("size"), S = m("spread");
  a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer());
  for (const be of [0, 1, 2, 3])
    a.enableVertexAttribArray(be), a.vertexAttribDivisor(be, 1);
  a.enable(a.BLEND);
  const A = [];
  let R = 0, M = !1, C = 0, K = 0;
  function I() {
    for (; !x && !w && !M && R < vl && R + A.length < vl + mp; ) {
      const be = t.next(gp);
      if (!be.length) break;
      for (const ie of be) d.add(ie);
      B(be);
    }
    x || R || A.length || (p.size && !w && !K && C < bp && (K = setTimeout(z, _p * 2 ** Math.min(C++, 4))), t.idle());
  }
  function z() {
    clearTimeout(K), K = 0, M = !1;
    for (const be of p) d.delete(be);
    p.clear(), I();
  }
  async function B(be) {
    R++;
    try {
      const ie = await fetch("/g?s=" + be.join("."));
      if (!ie.ok) throw new Error(String(ie.status));
      const pe = new Uint8Array(await ie.arrayBuffer()), H = be.filter((me, xe) => pe[xe] === 1);
      H.length && (A.push({ hashes: H, data: pe.subarray(be.length) }), C = 0), be.forEach((me, xe) => pe[xe] === 1 || p.add(me));
    } catch {
      for (const ie of be) p.add(ie);
      M = !0;
    }
    R--, !x && (A.length && W(), I());
  }
  const G = [];
  let N = 0;
  function W() {
    !N && !x && (N = requestAnimationFrame(se));
  }
  function se() {
    if (N = 0, x) return;
    for (; G.length && a.getSyncParameter(G[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(G.shift());
    const be = performance.now() + 2;
    let ie = !1;
    for (; A.length && !w && G.length < yp && performance.now() < be; ) {
      const pe = A[0], H = g % Xr;
      if (H === 0 && !fe()) break;
      const me = Math.min(wp, pe.hashes.length, Xr - H);
      a.bindTexture(i, v[Math.floor(g / Xr)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        H,
        Qr,
        Qr,
        me,
        l,
        pe.data.subarray(0, me * fl)
      );
      for (const xe of pe.hashes.splice(0, me))
        u.set(xe, g++), le.has(xe) && (J = !0);
      pe.data = pe.data.subarray(me * fl), pe.hashes.length || A.shift(), G.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), ie = !0;
    }
    w && (A.length = 0), ie && t.arrived(), A.length && W(), I();
  }
  function fe() {
    if (v.length >= pp)
      return w = !0, !1;
    const be = a.createTexture();
    return a.bindTexture(i, be), a.texStorage3D(i, 1, l, Qr, Qr, Xr), a.getError() !== a.NO_ERROR ? (a.deleteTexture(be), w = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), v.push(be), !0);
  }
  let oe = 0, ve = 0, $ = 0, _e = 0, ke = !0;
  const le = /* @__PURE__ */ new Set();
  let J = !1, Y = "", de = null;
  function re(be) {
    const ie = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (ie === Y && de === (be === "framed") && !ke) return !1;
    Y = ie, de = be === "framed";
    const { rim: pe, ink: H, drops: me, shine: xe, dim: Ye } = kp[Y];
    return a.uniform1f(m("px"), _e), a.uniform4fv(m("rim"), pe), a.uniform3fv(m("shadow"), H), a.uniform3fv(m("drops"), me), a.uniform1f(m("shine"), xe), a.uniform1f(m("dim"), Ye), a.uniform1f(m("frame"), de ? Sp * _e : 0), !0;
  }
  function we({ rows: be, items: ie, width: pe, look: H, top: me, upward: xe, vh: Ye, whole: Ne, between: Re }) {
    if (x || pe <= 0) return;
    const Pe = window.devicePixelRatio || 1, Ge = Math.min(Ye * xp, Math.ceil(Ne), Math.floor(c / Pe));
    if (r.hidden = Ge <= 0, r.hidden) return;
    (Ge !== ve || pe !== $ || Pe !== _e) && (ve = Ge, $ = pe, _e = Pe, r.width = Math.round(pe * Pe), r.height = Math.round(Ge * Pe), r.style.width = pe + "px", r.style.height = Ge + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(k, r.width, r.height), ke = !0), re(H) && (ke = !0);
    const Ze = Rp(me, Ye, ve, Ne, xe), Qe = me - oe < Ye * (xe ? 2 : 0.25) && oe > 0 || oe + ve - me - Ye < Ye * (xe ? 0.25 : 2) && oe + ve < Ne;
    if (!ke && (!Qe || Ze === oe)) return;
    ke = !1, oe = Ze, r.style.transform = "translateY(" + oe + "px)";
    const We = [];
    let ft = 0;
    le.clear(), J = !1;
    const Pt = (nt, et, rt, O, b, F, ce, Me, ze) => {
      let Oe = u.get(nt.s);
      Oe === void 0 && (le.add(nt.s), Oe = u.get(et.s), nt = et);
      const He = Oe === void 0 ? 0 : Math.floor(Oe / Xr), [ne, Ee] = Ap(nt, F, ce), Xe = We[Math.max(0, ze)] ??= /* @__PURE__ */ new Map();
      let De = Xe.get(He);
      De || Xe.set(He, De = []), De.push(
        O * Pe,
        (b - oe) * Pe,
        F * Pe,
        ce * Pe,
        ne,
        Ee,
        Oe === void 0 ? -1 : Oe % Xr,
        (ze < 0 ? 3 : 5) * Pe,
        rt[0],
        rt[1],
        rt[2],
        ze,
        Math.min(Me, ce) * Pe
      ), ft++;
    }, kt = Re(oe, oe + ve);
    for (let nt = kt ? kt[0] : 0; kt && nt <= kt[1]; nt++) {
      const et = be[nt];
      for (const rt of ca(et, ie, pe, H)) {
        const O = ie[rt.index], b = et.height - rt.dy, F = et.top + rt.dy, ce = u.has(O.s) ? [0, 0, 0] : t.colour(O);
        if (!ce) {
          le.add(O.s);
          continue;
        }
        const Me = Xs(H, O);
        Pt(O, O, ce, rt.x, F, rt.w, b, b, Me.length ? 0 : -1), Me.length && Ni(H, Me.length, rt.w, b).forEach(({ rest: ze }, Oe) => {
          const He = rt.w * (1 - ze.s) / 2, ne = -ze.y - b * (1 - ze.s) / 2;
          Pt(Me[Oe], O, ce, rt.x + He, F - ne, rt.w * ze.s, b * ze.s, ne + 6, Oe + 1);
        });
      }
    }
    if (a.clear(a.COLOR_BUFFER_BIT), !ft) return;
    const lt = new Float32Array(ft * ks);
    let it = 0;
    We.reverse();
    for (const nt of We)
      for (const et of nt?.values() ?? [])
        lt.set(et, it), it += et.length;
    a.bufferData(a.ARRAY_BUFFER, lt, a.STREAM_DRAW);
    let ht = 0;
    for (const nt of We)
      if (nt) {
        if (We.length > 1) {
          a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(S, Ep * Pe);
          let et = 0;
          for (const rt of nt.values()) et += rt.length;
          Se(ht, et);
        }
        a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(S, 0);
        for (const [et, rt] of nt)
          a.bindTexture(i, v[et] ?? null), Se(ht, rt.length), ht += rt.length;
      }
  }
  function Se(be, ie) {
    let pe = be * 4;
    [4, 4, 3, 2].forEach((H, me) => {
      a.vertexAttribPointer(me, H, a.FLOAT, !1, ks * 4, pe), pe += H * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, ie / ks);
  }
  function Ae() {
    x = !0, clearTimeout(K), cancelAnimationFrame(N), A.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    x || (Ae(), t.lost());
  }), e.prepend(r), {
    paint: we,
    /** Whether a photograph's picture is here to draw. */
    has: (be) => u.has(be),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (be) => d.has(be),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      C = 0, M ? z() : I();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      ke = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return J && (ke = !0), J;
    },
    destroy() {
      Ae(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const pl = 2500, Lp = 6e4, gl = 2, Op = 200, ml = 0.5, Np = 2, Ip = 2, Dp = 3e3, jp = 4, _l = 1, Ss = 2, bl = 4, zp = 3e7, wl = 1.2, Es = 110, Fp = 40, qp = 2200, Hn = /* @__PURE__ */ new WeakMap();
function Bp(e) {
  return Hn.get(e).photo.getBoundingClientRect();
}
function Hp(e) {
  const { cards: t } = Hn.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function Kp(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null, p = 0, v = r.look ?? "plain", g = r.order ?? null, w = 0, x = null, m = null, k = null, S = null, A = !1, R = !1, M = 0, C = 0, K = 0, I = r.onState || (() => {
  }), z = !0, B = 0, G = !1, N = !1;
  function W(T) {
    if (M <= 0) return;
    const q = s.length;
    if (p = Oi(s, a, p, M, T, v, g), s.length > q) {
      const U = s[s.length - 1];
      w = U.top + U.height + rn;
      for (const te of s.slice(q)) o.push(...dh(te, a, M, v));
    }
    fe();
  }
  function se() {
    if (m === null || A || M <= 0 || p >= m) return 0;
    const T = s.length ? p / s.length : Math.max(1, M / Jn), q = s.length ? w / s.length : Jn + rn, U = Math.round((m - p) / T * q);
    return Math.max(0, Math.min(U, zp - w));
  }
  function fe() {
    e.style.height = w + se() + "px", t.style.top = Math.max(0, w - 1) + "px";
  }
  function oe() {
    return window.scrollY - e.offsetTop;
  }
  function ve(T) {
    for (const he of [c, i])
      for (let ue = he.length - 1; ue >= 0; ue--)
        if (he[ue].classList.contains("stacked") === T) return he.splice(ue, 1)[0];
    const q = document.createElement("div");
    q.className = T ? "tile stacked" : "tile", q.tabIndex = -1;
    const U = document.createElement("div");
    U.className = "tile-photo";
    const te = document.createElement("img");
    return te.decoding = "async", te.draggable = !1, te.addEventListener("load", () => q.classList.add("loaded")), te.addEventListener("error", () => q.classList.add("missing")), U.appendChild(te), q.appendChild(U), Hn.set(q, { img: te, photo: U, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(q), q;
  }
  function $(T, q, U = !1) {
    const te = Hn.get(q);
    for (const he of [te.img, ...te.cards.map((ue) => ue.firstChild)])
      he.complete || he.removeAttribute("src");
    if (te.asked = !1, q.classList.remove("loaded", "missing", "error", "found"), te.photo.style.backgroundImage = "", l.delete(T), te.kept = U && !q.contains(document.activeElement), te.kept) {
      c.push(q);
      return;
    }
    q.remove(), i.push(q);
  }
  function _e(T) {
    const q = Hn.get(T);
    if (!q.asked) return;
    q.cards.slice(0, q.frames.length).every((te) => te.firstChild.complete) && T.classList.add("dealt");
  }
  function ke(T, q) {
    const U = Hn.get(T);
    for (; U.cards.length < q; ) {
      const te = document.createElement("div");
      te.className = "print", te.hidden = !0;
      const he = document.createElement("img");
      he.decoding = "async", he.draggable = !1, he.fetchPriority = "low", he.addEventListener("load", () => {
        te.classList.add("in"), _e(T);
      }), he.addEventListener("error", () => _e(T)), te.appendChild(he), T.insertBefore(te, T.firstChild), te.style.setProperty("--deep", String(U.cards.length + 1)), U.cards.push(te);
    }
    U.tally || (U.tally = document.createElement("span"), U.tally.className = "tally-chip", U.tally.textContent = "0", U.photo.appendChild(U.tally));
  }
  function le(T, q, U, te, he) {
    const ue = Hn.get(T);
    U.length && ke(T, U.length), T.classList.remove("dealt"), ue.frames = U, ue.w = te, ue.h = he;
    for (const qe of ue.cards)
      qe.hidden || (qe.hidden = !0, qe.className = "print");
    ue.tally && (ue.tally.firstChild.data = String(q.n));
  }
  function J(T, q) {
    const U = Ni(v, T.frames.length, T.w, T.h);
    T.frames.forEach((te, he) => {
      const ue = T.cards[he];
      ue.dataset.id = String(te.id), ue.className = q ? "print" : "print prompt", ue.style.setProperty("--rest", Y(U[he].rest)), ue.style.setProperty("--open", Y(U[he].open)), ue.hidden = !1, ue.firstChild.src = "/t/" + te.s + ".webp";
    });
  }
  const Y = ({ y: T, s: q }) => `translateY(${T.toFixed(2)}px) scale(${q.toFixed(4)})`;
  let de = 0;
  function re(T = oe()) {
    if (clearTimeout(de), de = 0, v === "plain" || !z) return;
    const q = window.innerHeight, U = T - q / 2, te = Kn(s, U, U + q * 2);
    if (te)
      for (let he = s[te[0]].from; he < s[te[1]].to; he++) {
        const ue = Hn.get(l.get(he));
        if (!ue || ue.asked || (ue.asked = !0, !ue.frames.length)) continue;
        const qe = l.get(he).classList.contains("backed");
        J(ue, Ae === 0 && !ue.kept && !qe && Qe.has(he));
      }
  }
  let we = 0, Se = 0, Ae = 0;
  function be(T) {
    Ae < wl ? re(T) : (clearTimeout(de), de = setTimeout(() => {
      Ae = 0, re();
    }, Es));
  }
  function ie(T, q, U, te, he, ue) {
    let qe = l.get(T);
    const pt = a[T];
    if (!qe) {
      const Yt = Xs(v, pt);
      qe = ve(Yt.length > 0), qe.dataset.index = String(T);
      const qt = Hn.get(qe).img;
      le(qe, pt, Yt, te, he), qt.fetchPriority = ue ? "high" : "low", qe.classList.remove("loaded", "missing"), qt.src = "/t/" + pt.s + ".webp";
      const Sn = d?.has(pt.s) ?? !1;
      qe.classList.toggle("backed", Sn), Sn || u.push(T), r.fill && r.fill(qe, pt), qe.isConnected || e.appendChild(qe), l.set(T, qe);
    }
    qe.style.width = te + "px", qe.style.height = he + "px", qe.style.transform = "translate(" + q + "px," + U + "px)";
  }
  function pe(T) {
    return T.tint === void 0 && (T.tint = T.th ? r.average(T.th) : null), T.tint;
  }
  function H(T, q) {
    q.th && (q.url === void 0 && (q.url = r.thumbHash(q.th)), q.url && (Hn.get(T).photo.style.backgroundImage = "url(" + q.url + ")"));
  }
  function me() {
    K = 0;
    const T = performance.now() + jp, q = [];
    for (const te of u) {
      const he = l.get(te);
      he && !he.classList.contains("loaded") && q.push(te);
    }
    q.sort((te, he) => Number(Qe.has(he)) - Number(Qe.has(te)));
    let U = 0;
    for (; U < q.length && performance.now() < T; ) {
      const te = q[U++];
      H(l.get(te), a[te]);
    }
    u.length = 0;
    for (const te of q.slice(U)) u.push(te);
    u.length && (K = requestAnimationFrame(me));
  }
  const xe = /* @__PURE__ */ new Map(), Ye = [];
  let Ne = "";
  function Re(T, q) {
    const U = o.length ? Kn(o, T - q, T + q * 2) : null, te = U ? U.join() : "";
    if (te !== Ne) {
      Ne = te;
      for (const [he, ue] of xe)
        U && he >= U[0] && he <= U[1] || (xe.delete(he), ue.remove(), Ye.push(ue));
      for (let he = U?.[0] ?? 0; U && he <= U[1]; he++) {
        if (xe.has(he)) continue;
        const ue = o[he], qe = Ye.pop() ?? r.makeHead();
        qe.dataset.head = String(he), qe.style.width = ue.w + "px", qe.style.height = ue.height + "px", qe.style.transform = "translate(" + ue.x + "px," + ue.top + "px)", r.fillHead(qe, ue, Ge(ue.at)), e.appendChild(qe), xe.set(he, qe);
      }
    }
  }
  function Pe() {
    for (const T of xe.values())
      T.remove(), Ye.push(T);
    xe.clear(), o.length = 0, Ne = "";
  }
  function Ge(T) {
    const q = In(a, T, g);
    let U = T + 1;
    for (; U < a.length && In(a, U, g) === q; ) U++;
    return a.slice(T, U);
  }
  let Ze = 0;
  const Qe = /* @__PURE__ */ new Set();
  let We = 0, ft = 0;
  function Pt(T, q, U) {
    cancelAnimationFrame(We), We = 0;
    const te = U || !d ? 1 / 0 : performance.now() + Ip, he = s[T[0]].from, ue = s[T[1]].to, qe = [];
    for (const vt of l.keys()) (vt < he || vt >= ue) && qe.push(vt);
    const pt = [];
    for (let vt = T[0]; vt <= T[1]; vt++) pt.push(vt);
    const Yt = window.innerHeight, qt = (vt) => vt.top < q + Yt && vt.top + vt.height > q, Sn = (vt) => qt(vt) ? 0 : vt.top < q === G ? 1 : 2;
    pt.sort((vt, Vt) => Sn(s[vt]) - Sn(s[Vt]) || (G ? Vt - vt : vt - Vt)), Qe.clear();
    for (const vt of pt) {
      if (!qt(s[vt])) break;
      for (let Vt = s[vt].from; Vt < s[vt].to; Vt++) Qe.add(Vt);
    }
    let cn = !1, En = 0;
    const wr = !it(q, Yt);
    for (const vt of pt) {
      const Vt = s[vt];
      if (!(l.has(Vt.from) && l.has(Vt.to - 1))) {
        if (!(wr && qt(Vt)) && te < 1 / 0 && (cn = En++ >= Np || performance.now() > te))
          break;
        for (let Yr = Vt.from; Yr < Vt.to && qe.length; Yr++) {
          const La = qe.pop();
          $(La, l.get(La), !0);
        }
        kt(Vt, qt(Vt));
      }
    }
    for (const vt of c) vt.remove();
    for (i.push(...c.splice(0)); qe.length && !(cn ||= performance.now() > te); ) {
      const vt = qe.pop();
      $(vt, l.get(vt));
    }
    cn && (We = requestAnimationFrame(() => lt())), u.length && !K && (K = requestAnimationFrame(me));
  }
  function kt(T, q) {
    for (const U of ca(T, a, M, v))
      ie(U.index, U.x, T.top + U.dy, U.w, T.height - U.dy, q);
  }
  function lt(T = !1) {
    if (!z) return;
    const q = window.innerHeight, U = window.scrollY, te = U - e.offsetTop, he = performance.now();
    if (U !== we) {
      G = U > 0 && U < we;
      const qt = Math.max(1, he - Se);
      Ae += (Math.abs(U - we) / qt - Ae) * (1 - Math.exp(-qt / Fp)), we = B = U, Se = he;
    } else he - Se >= Es && (Ae = 0);
    d?.paint({
      rows: s,
      items: a,
      width: M,
      look: v,
      top: te,
      upward: G,
      vh: q,
      whole: w,
      between: (qt, Sn) => Kn(s, qt, Sn)
    }), Re(te, q);
    const ue = it(te, q), qe = ue ? ml : G ? Ss : _l, pt = ue ? ml : G ? _l : Ss, Yt = Kn(s, te - q * qe, te + q * (1 + pt));
    if (Yt) {
      if (U !== Ze && (Ze = U, Oe = G ? Math.max(0, s[Yt[0]].from - Op) : s[Yt[0]].from), clearTimeout(ft), !T && Ae >= wl && ue) {
        clearTimeout(de), ft = setTimeout(lt, Es);
        return;
      }
      Pt(Yt, te, T), be(te);
    }
  }
  function it(T, q) {
    const U = d && Kn(s, T, T + q);
    if (!U) return !1;
    const te = s[U[0]].from, he = s[U[1]].to;
    let ue = 0;
    for (let qe = te; qe < he; qe++) d.has(a[qe].s) || ue++;
    return ue <= (he - te) * 0.1;
  }
  function ht(T = oe()) {
    return M <= 0 || !z ? !1 : w - (T + window.innerHeight) < pl;
  }
  function nt() {
    return r.readAhead && z && M > 0 && !A && a.length < Lp;
  }
  function et() {
    nt() ? b(!0) : d ? d.load() : rt();
  }
  function rt() {
    for (let T = 0; T < gl; T++) Xe();
  }
  let O = Promise.resolve();
  function b(T = !1) {
    return R || A || (R = !0, O = ce(T)), O;
  }
  function F(T) {
    typeof T.stacks == "number" ? (m = T.stacks, k = typeof T.total == "number" ? T.total : null, S = T.stacked ?? null) : typeof T.total == "number" && (m = T.total);
  }
  async function ce(T) {
    const q = C;
    let U = !1;
    I({ loading: !T, count: a.length, exhausted: A, total: m, tiles: k, stacked: S });
    try {
      do {
        const te = await r.fetchPage(x);
        if (q !== C) return;
        for (const he of te.photos) a.push(he);
        x = te.next, A = x === null, F(te), W(A), d?.spoil(), lt(), d?.load(), I({ loading: !T, count: a.length, exhausted: A, total: m, tiles: k, stacked: S });
      } while (!A && ht());
    } catch (te) {
      U = !0, q === C && I({ error: String(te) });
    } finally {
      q === C && (R = !1, I({ loading: !1, count: a.length, exhausted: A, total: m, tiles: k, stacked: S }), U || et());
    }
  }
  const Me = /* @__PURE__ */ new Set();
  let ze = 0, Oe = 0;
  function He(T) {
    for (let q = 0; q < a.length; q++) {
      Oe >= a.length && (Oe = 0);
      const U = T(a[Oe]);
      if (U) return U;
      Oe++;
    }
    return null;
  }
  const ne = () => He(({ s: T }) => Me.has(T) || d?.has(T) ? null : T);
  function Ee(T) {
    const q = /* @__PURE__ */ new Set(), U = ({ s: ue }) => !q.has(ue) && !d.asked(ue), te = (ue) => U(ue) ? ue.s : null, he = (ue) => Xs(v, ue).find(U)?.s;
    for (const ue of [te, he])
      for (let qe; q.size < T && (qe = He(ue)); ) q.add(qe);
    return [...q];
  }
  async function Xe() {
    if (!r.readAhead || ze >= gl) return;
    ze++;
    let T = 0;
    for (let q; z && !R && T < 3 && (q = ne()) !== null; ) {
      Me.add(q);
      try {
        await (await fetch("/t/" + q + ".webp", { priority: "low" })).arrayBuffer(), T = 0;
      } catch {
        T++, Me.delete(q), await new Promise((U) => setTimeout(U, 1e3));
      }
    }
    ze--;
  }
  let De = 0;
  function Te() {
    z && (B = window.scrollY, !De && (De = requestAnimationFrame(() => {
      De = 0;
      const T = oe();
      lt(), je && zt(), ht(T) && b();
    })));
  }
  function Ce(T) {
    const q = Kn(s, oe(), oe() + window.innerHeight), U = [];
    if (q)
      for (const ue of s.slice(q[0], q[1] + 1))
        for (let qe = ue.from; qe < ue.to; qe++)
          U.push({ id: a[qe].id, at: qe, offset: ue.top - oe() });
    for (const [ue, qe] of Array.from(l)) $(ue, qe);
    s.length = 0, Pe(), u.length = 0, p = 0, w = 0, d?.spoil();
    let te = U[0];
    if (T) {
      T();
      const ue = new Map(a.flatMap((pt, Yt) => (pt.m ?? [pt]).map((qt) => [qt.id, Yt]))), qe = U.filter((pt) => ue.has(pt.id)).map((pt) => ({ ...pt, at: ue.get(pt.id), by: Math.abs(ue.get(pt.id) - pt.at) }));
      te = qe.reduce((pt, Yt) => Yt.by < pt.by ? Yt : pt, qe[0]);
    }
    W(A);
    const he = te && s.find((ue) => ue.to > te.at);
    he && window.scrollY > 0 && window.scrollTo(0, he.top + e.offsetTop - te.offset), lt(!0), r.laid?.(), ht() && b();
  }
  async function Ue() {
    const T = ++C;
    R = !0, I({ loading: !0 });
    const q = () => {
      if (!r.readAhead) return a.length;
      const ue = Kn(s, oe(), oe() + window.innerHeight * (1 + Ss));
      return ue ? s[ue[1]].to : 0;
    }, U = [];
    let te = null, he = !1;
    try {
      do {
        const ue = await r.fetchPage(te);
        if (T !== C) return;
        U.push(...ue.photos), te = ue.next, F(ue);
      } while (te !== null && U.length < q());
      R = !1, x = te, A = te === null, Ce(() => {
        a.length = 0;
        for (const ue of U) a.push(ue);
      });
    } catch (ue) {
      he = !0, T === C && I({ error: String(ue) });
    } finally {
      T === C && (he && (R = !1), I({ loading: !1, count: a.length, exhausted: A, total: m, tiles: k, stacked: S }), he || et());
    }
  }
  function $e() {
    if (!z) return;
    const T = e.clientWidth;
    T === M || T <= 0 || (M = T, Ce());
  }
  let tt = !1, je = null, Fe = 0, Ke = null, mt = !1;
  function Tt(T, q) {
    const U = e.getBoundingClientRect();
    return { x: T - U.left, y: q - U.top };
  }
  function St(T) {
    Ke || (Ke = document.createElement("div"), Ke.className = "marquee", e.appendChild(Ke)), Ke.hidden = !1, Ke.style.width = T.right - T.left + "px", Ke.style.height = T.bottom - T.top + "px", Ke.style.transform = "translate(" + T.left + "px," + T.top + "px)";
  }
  function zt() {
    if (!je) return;
    const { x: T, y: q } = Tt(je.cx, je.cy);
    if (!je.live) {
      if (Math.abs(T - je.ax) < bl && Math.abs(q - je.ay) < bl) return;
      je.live = !0, r.sweepStart(je.index === null ? null : a[je.index], je.index);
    }
    const U = {
      left: Math.min(je.ax, T),
      right: Math.max(je.ax, T),
      top: Math.min(je.ay, q),
      bottom: Math.max(je.ay, q)
    };
    St(U), r.sweepMove(ws(s, a, M, U, v).map((te) => a[te]));
  }
  function Xt(T) {
    if (mt = !1, !tt || T.button !== 0 || T.shiftKey) return;
    const { x: q, y: U } = Tt(T.clientX, T.clientY), he = ws(s, a, M, { left: q, top: U, right: q, bottom: U }, v);
    je = {
      ax: q,
      ay: U,
      cx: T.clientX,
      cy: T.clientY,
      index: he.length ? he[0] : null,
      live: !1
    }, window.addEventListener("pointermove", en), window.addEventListener("pointerup", yt), window.addEventListener("pointercancel", yt);
  }
  function en(T) {
    je && (je.cx = T.clientX, je.cy = T.clientY, !Fe && (Fe = requestAnimationFrame(() => {
      Fe = 0, zt();
    })));
  }
  function yt(T) {
    if (!je) return;
    window.removeEventListener("pointermove", en), window.removeEventListener("pointerup", yt), window.removeEventListener("pointercancel", yt), cancelAnimationFrame(Fe), Fe = 0, je.cx = T.clientX, je.cy = T.clientY, zt();
    const q = je.live;
    je = null, Ke && (Ke.hidden = !0), q && (mt = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", Xt);
  function Kt(T) {
    const q = T.target.closest(".tile");
    if (q || !d) return q;
    const { x: U, y: te } = Tt(T.clientX, T.clientY), [he] = ws(s, a, M, { left: U, top: te, right: U, bottom: te }, v);
    return he === void 0 ? null : (lt(!0), l.get(he) ?? null);
  }
  function Et(T) {
    if (mt) {
      mt = !1;
      return;
    }
    const q = T.target.closest(".day");
    if (q) {
      r.head(o[Number(q.dataset.head)], T);
      return;
    }
    const U = Kt(T);
    if (!U || !e.contains(U)) return;
    const te = Number(U.dataset.index), he = a[te];
    he && r.activate && r.activate(he, T, U, te);
  }
  e.addEventListener("click", Et);
  function Mt(T) {
    const q = Hn.get(T.target.closest(".tile"));
    for (const U of q?.cards ?? []) U.classList.remove("prompt");
  }
  e.addEventListener("pointerover", Mt);
  function ee(T) {
    const q = r.menu && Kt(T);
    if (!q) return;
    const U = Number(q.dataset.index);
    a[U] && r.menu(a[U], T, q, U);
  }
  e.addEventListener("contextmenu", ee), window.addEventListener("scroll", Te, { passive: !0 });
  let Le = 0;
  const Be = new ResizeObserver(() => {
    clearTimeout(Le), Le = setTimeout($e, 100);
  });
  Be.observe(e);
  const dt = new IntersectionObserver(
    (T) => {
      z && T.some((q) => q.isIntersecting) && b();
    },
    { rootMargin: "0px 0px " + pl + "px 0px" }
  );
  dt.observe(t);
  let Ft = 3, tn = 0;
  function kn() {
    !r.readAhead || Ft-- <= 0 || (d = Cp(e, {
      next: (T) => z ? Ee(T) : [],
      colour: pe,
      arrived: () => {
        d.freshen() && lt();
      },
      idle: rt,
      lost: () => {
        d = null, Ce(), et(), tn = setTimeout(() => {
          kn(), et();
        }, Dp);
      }
    }));
  }
  return M = e.clientWidth, b(), kn(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(T = null) {
      C++, g = T, R = !1;
      for (const [q, U] of Array.from(l)) $(q, U);
      a.length = 0, s.length = 0, Pe(), u.length = 0, p = 0, w = 0, x = null, m = null, k = null, S = null, A = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), lt(), b();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(T) {
      const q = typeof T == "number" ? T : null;
      q !== m && (m = q, fe(), I({ total: m }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [T, q] of xe) r.fillHead(q, o[T], Ge(o[T].at));
      if (r.fill)
        for (const [T, q] of l) r.fill(q, a[T]);
    },
    /** Draw the stacks another way or not at all, and lay the rows out by day or not. The
     * reader stays where they are. */
    setLook(T, q = g) {
      T === v && q === g || (v = T, g = q, M = e.clientWidth, Ce(), et());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(T) {
      T !== z && (z = T, clearTimeout(de), T && (window.scrollTo(0, B), $e(), lt(!0), N ? this.refresh() : ht() ? b() : et()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return N = !z, N ? Promise.resolve() : (O = Ue(), O);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(T) {
      return { item: a[T], tile: l.get(T) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(T) {
      const q = (te) => te.id === T || te.m?.some((he) => he.id === T);
      let U = 0;
      for (; ; ) {
        for (; U < a.length; U++) if (q(a[U])) return U;
        if (A) return -1;
        const te = a.length;
        if (await b(), a.length === te) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(T) {
      const q = l.get(T);
      q && (q.classList.add("found"), setTimeout(() => q.classList.remove("found"), qp));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(T) {
      for (; T >= p && !A; ) {
        const he = p;
        if (await b(), p === he) break;
      }
      const q = s.find((he) => he.to > T);
      if (!q) return null;
      const U = Math.max(0, (window.innerHeight - q.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + q.top - U)), lt(!0);
      const te = l.get(T);
      return te ? { item: a[T], tile: te } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(T) {
      l.get(T)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(T) {
      tt = T;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(T) {
      const q = C, U = In(a, T, g);
      let te = T;
      for (; te > 0 && In(a, te - 1, g) === U; ) te--;
      for (; ; ) {
        const he = Ge(te), ue = a.length;
        if (A || te + he.length < ue - po) return { from: te, day: U, items: he };
        if (await b(), q !== C || a.length === ue) return { from: T, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(T, q) {
      return a.slice(Math.min(T, q), Math.max(T, q) + 1);
    },
    destroy() {
      C++, z = !1, e.removeEventListener("click", Et), e.removeEventListener("pointerover", Mt), e.removeEventListener("contextmenu", ee), clearTimeout(de), e.removeEventListener("pointerdown", Xt), window.removeEventListener("pointermove", en), window.removeEventListener("pointerup", yt), window.removeEventListener("pointercancel", yt), window.removeEventListener("scroll", Te), Be.disconnect(), dt.disconnect(), clearTimeout(Le), clearTimeout(ft), clearTimeout(tn), cancelAnimationFrame(We), cancelAnimationFrame(K), d?.destroy(), cancelAnimationFrame(Fe), Ke?.remove();
    }
  };
}
var Yp = /* @__PURE__ */ P('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function yl(e, t) {
  bt(t, !0);
  let r = ae(t, "key", 3, ""), a = ae(t, "total", 3, null), s = ae(t, "triage", 3, !1), o = ae(t, "look", 3, "plain"), l = ae(t, "active", 3, !0), i = ae(t, "dated", 3, null), c = ae(t, "byDay", 3, !0), u = ae(t, "excludedDirs", 19, () => []), d = ae(t, "selecting", 3, !1), p = ae(t, "selectedKeys", 19, () => []), v = ae(t, "onActivate", 3, () => {
  }), g = ae(t, "onMenu", 3, null), w = ae(t, "onDay", 3, () => {
  }), x = ae(t, "onOverride", 3, async () => null), m = ae(t, "onExcludeFolder", 3, () => {
  }), k = ae(t, "onState", 3, () => {
  }), S = ae(t, "onSweepStart", 3, () => {
  }), A = ae(t, "onSweepMove", 3, () => {
  }), R = ae(t, "onSweepEnd", 3, () => {
  }), M = /* @__PURE__ */ V(null), C = /* @__PURE__ */ V(null), K = /* @__PURE__ */ V(null), I = null, z = "";
  const B = /* @__PURE__ */ j(() => new Set(p())), G = { null: "exclude", exclude: "include", include: "clear" };
  function N(b) {
    const F = b.toLowerCase().startsWith(ia.toLowerCase()) ? b.slice(ia.length + 1) : b;
    return F.length > 64 ? "…" + F.slice(-64) : F;
  }
  function W(b) {
    const F = document.createElement("div");
    F.className = "tile-path", b.appendChild(F);
    const ce = document.createElement("button");
    ce.className = "chip", ce.type = "button", b.appendChild(ce);
    const Me = document.createElement("button");
    Me.className = "dirchip", Me.type = "button", Me.textContent = "Exclude folder", b.appendChild(Me);
  }
  function se(b, F) {
    const ce = b.querySelector(".tile-path");
    ce && (ce.textContent = F.p ? N(F.p) : "");
    const Me = b.querySelector(".dirchip");
    if (Me) {
      const Oe = Ri(F.p ?? ""), He = Oe !== "" && uo(u(), Oe);
      Me.hidden = Oe === "", Me.disabled = He, Me.dataset.state = He ? "exclude" : "none", Me.title = He ? `Already excluded: ${Oe}` : `Exclude everything in ${Oe}, subfolders too`;
    }
    const ze = b.querySelector(".chip");
    ze && (ze.dataset.state = F.o || "none", ze.textContent = F.o === "exclude" ? "Excluded" : F.o === "include" ? "Kept" : "Exclude this file", ze.title = F.o === "exclude" ? "You excluded this file. Click to keep it" : F.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const fe = /* @__PURE__ */ j(() => c() ? i() : null), oe = op();
  let ve = !0, $ = !1;
  function _e() {
    return ve && n(M).clientWidth > 0 && (oe.update(I.itemsBetween(0, 1 / 0), n(M).clientWidth, o(), $, n(fe)), ve = !1), oe;
  }
  const ke = (b) => l() ? _e().dayAt(b) : void 0;
  let le = /* @__PURE__ */ V(
    []
    // for the date menu; none until the whole view has been read
  );
  function J() {
    ve = !0, n(fe) && requestIdleCallback(() => {
      n(M) && n(fe) && _(le, _e() && $ ? oe.months() : []);
    });
  }
  let Y = null;
  function de(b) {
    const F = b.target.closest(".tile");
    if (!F || b.ctrlKey || b.altKey || b.metaKey) return;
    const ce = Number(F.dataset.index);
    if (b.key === "Tab" && b.shiftKey) {
      n(K).tabIndex = -1, setTimeout(() => n(K).tabIndex = 0);
      return;
    }
    if (b.key === "Enter" || b.key === " " && d()) {
      b.preventDefault(), b.repeat || v()(I.at(ce).item, F, ce, b.shiftKey);
      return;
    }
    const Me = _e().step(ce, b.key, window.innerHeight - n(M).offsetTop, Y);
    Me && (b.preventDefault(), Y = Me.goal, Me.at !== ce && re(Me.at));
  }
  async function re(b) {
    we(b), I.at(b).tile || await I.walkTo(b), I.focus(b);
  }
  function we(b) {
    const { top: F, height: ce, lead: Me } = oe.rowOf(b), ze = F - Me, Oe = ce + Me, He = d() ? 78 : 14, ne = ze + Oe + n(M).offsetTop + He - window.innerHeight;
    window.scrollY > ze ? window.scrollTo(0, ze) : window.scrollY < ne && window.scrollTo(0, ne);
  }
  function Se() {
    const b = _e().firstBelow(window.scrollY);
    b >= 0 && re(b);
  }
  function Ae(b) {
    const F = b.target.closest(".tile"), ce = F && I.at(Number(F.dataset.index)).item;
    if (!ce) return;
    const Me = ce.d ? Er(ce.d) : "No date";
    F.setAttribute("role", "button"), F.setAttribute("aria-label", ce.n > 1 ? `${Me}, stack of ${ce.n}` : Me);
  }
  function be() {
    n(K).tabIndex = 0, n(K).addEventListener("focus", Se), n(M).addEventListener("keydown", de), n(M).addEventListener("pointerdown", () => Y = null), n(M).addEventListener("focusin", Ae);
  }
  function ie(b) {
    const F = document.createElement("span");
    F.className = "tick", b.appendChild(F);
  }
  function pe(b, F) {
    b.dataset.selected = n(B).has(ts(F)) ? "on" : "off";
  }
  function H() {
    const b = document.createElement("div");
    b.className = "day", b.setAttribute("role", "heading"), b.setAttribute("aria-level", "2");
    const F = document.createElement("button");
    F.type = "button", F.className = "day-name", F.tabIndex = -1;
    const ce = document.createElement("button");
    return ce.type = "button", ce.className = "day-all", ce.tabIndex = -1, b.append(F, ce), b;
  }
  function me(b, { day: F, month: ce, w: Me }, ze) {
    const [Oe, He] = b.children;
    Oe.replaceChildren(...rd(F, ce, Me).flatMap(([De, Te], Ce) => {
      const Ue = document.createElement("strong");
      return Ue.textContent = De, [Ce ? " · " : "", Ue, Te && " " + Te];
    })), Oe.classList.toggle("first", ce && F !== null);
    const ne = F ? Er(F) : "No date";
    Oe.title = d() || !F ? "" : `See only ${ne}`;
    const Ee = d() ? ze.filter((De) => n(B).has(ts(De))).length : 0, Xe = Ee ? Ee === ze.length ? "all" : "some" : "none";
    He.dataset.state = Xe, He.title = Xe === "all" ? "Deselect the whole day" : "Select the whole day", He.setAttribute("aria-label", `Select the whole day, ${ne}`), He.setAttribute("aria-pressed", Xe === "some" ? "mixed" : String(Xe === "all"));
  }
  xn(() => (I = Kp(n(M), n(C), {
    fetchPage: (b) => t.fetchPage(b),
    thumbHash: ki,
    average: Gd,
    readAhead: !s(),
    extend: s() ? W : ie,
    fill: s() ? se : pe,
    look: on(() => o()),
    order: on(() => n(fe)),
    makeHead: H,
    fillHead: me,
    head: ({ day: b, at: F }, ce) => {
      const Me = ce.target.closest(".day-all") !== null;
      (Me || ce.target.closest(".day-name")) && w()(b, F, Me);
    },
    laid: J,
    menu: g() ? (b, F, ce, Me) => {
      F.preventDefault(), g()(b, ce, Me, F.clientX, F.clientY);
    } : null,
    onState: (b) => {
      $ = b.exhausted ?? $, J(), k()(b);
    },
    sweepStart: (b, F) => S()(b, F),
    sweepMove: (b) => A()(b),
    sweepEnd: () => R()(),
    activate: async (b, F, ce, Me) => {
      if (F.target.closest(".dirchip")) {
        m()(b);
        return;
      }
      if (!F.target.closest(".chip")) {
        v()(b, ce, Me, F.shiftKey);
        return;
      }
      const ze = G[b.o ?? "null"];
      b.o = await x()(b, ze), se(ce, b);
    }
  }), z = r(), I.setSweeping(d()), I.setActive(l()), s() || be(), () => I?.destroy())), Ct(() => {
    I?.setSweeping(d());
  }), Ct(() => {
    const b = r(), F = a(), ce = l(), Me = o(), ze = n(fe);
    I && (I.setActive(ce), ce && (ve = !0, b !== z ? (z = b, _(le, []), I.setLook(Me), I.reset(ze)) : I.setLook(Me, ze), F !== null && I.setTotal(F)));
  });
  function xe(b) {
    return I?.walkTo(b);
  }
  function Ye() {
    return I?.refresh();
  }
  function Ne(b) {
    return I?.at(b);
  }
  function Re(b) {
    I?.focus(b);
  }
  async function Pe(b) {
    return await I?.indexOf(b) ?? -1;
  }
  function Ge(b) {
    I?.flash(b);
  }
  function Ze(b, F) {
    return I?.itemsBetween(b, F) ?? [];
  }
  async function Qe(b) {
    return await I?.dayAround(b) ?? { from: b, day: null, items: [] };
  }
  let We = "";
  Ct(() => {
    const b = u().join(`
`);
    !I || b === We || (We = b, I.refill());
  });
  let ft = null, Pt = !1;
  Ct(() => {
    const b = p(), F = d();
    !I || b === ft && F === Pt || (ft = b, Pt = F, I.refill());
  });
  var kt = {
    walkTo: xe,
    refresh: Ye,
    tileAt: Ne,
    focusTile: Re,
    indexOf: Pe,
    flash: Ge,
    itemsBetween: Ze,
    dayAround: Qe
  }, lt = Yp();
  _t("resize", an, () => ve = !0);
  var it = Ve(lt);
  {
    var ht = (b) => {
      {
        let F = /* @__PURE__ */ j(() => !l());
        hp(b, {
          dayAt: ke,
          get months() {
            return n(le);
          },
          get hidden() {
            return n(F);
          }
        });
      }
    };
    X(it, (b) => {
      i() && b(ht);
    });
  }
  var nt = h(it, 2);
  pn(nt, (b) => _(K, b), () => n(K));
  var et = h(nt, 2);
  let rt;
  var O = f(et);
  return pn(O, (b) => _(C, b), () => n(C)), pn(et, (b) => _(M, b), () => n(M)), D(() => {
    ge(nt, "hidden", !l()), rt = Ie(et, 1, "canvas", null, rt, { selecting: d(), framed: o() === "framed" }), ge(et, "hidden", !l());
  }), y(e, lt), wt(kt);
}
var Up = /* @__PURE__ */ P('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Wp = /* @__PURE__ */ P('<th class="num svelte-1v3p82v"> </th>'), Gp = /* @__PURE__ */ Rn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Xp = /* @__PURE__ */ P('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Vp = /* @__PURE__ */ Rn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Jp = /* @__PURE__ */ P('<button type="button" class="pick svelte-1v3p82v"> </button>'), Zp = /* @__PURE__ */ P('<td class="num svelte-1v3p82v"> </td>'), Qp = /* @__PURE__ */ P('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), $p = /* @__PURE__ */ P('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function eg(e, t) {
  bt(t, !0);
  let r = ae(t, "rows", 19, () => []), a = ae(t, "rules", 19, () => []), s = ae(t, "root", 3, null), o = ae(t, "picked", 3, null), l = ae(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ j(() => t.screen.rule !== !1);
  function c(w) {
    const x = t.screen.id === 0 && a().find((m) => m.predicate === w.key)?.term;
    return x ? $a(x) : t.screen.label ? t.screen.label(w) : w.key;
  }
  const u = /* @__PURE__ */ j(() => new Map(r().map((w) => [
    w.key,
    t.screen.rule === !1 ? null : Pi(a(), t.screen.toRule(w, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var p = Vn(), v = Ve(p);
  {
    var g = (w) => {
      var x = $p(), m = f(x), k = f(m), S = f(k);
      {
        var A = (z) => {
          var B = Up();
          y(z, B);
        };
        X(S, (z) => {
          n(i) && z(A);
        });
      }
      var R = h(S), M = f(R), C = h(R, 3);
      {
        var K = (z) => {
          var B = Wp(), G = f(B);
          D(() => L(G, t.screen.heading[1])), y(z, B);
        };
        X(C, (z) => {
          t.screen.heading[1] && z(K);
        });
      }
      var I = h(m);
      ct(I, 21, r, Un, (z, B, G) => {
        const N = /* @__PURE__ */ j(() => n(u).get(n(B).key));
        var W = Qp();
        let se;
        var fe = f(W);
        {
          var oe = (ie) => {
            const pe = /* @__PURE__ */ j(() => l().has(n(B).key));
            var H = Xp(), me = f(H);
            let xe;
            var Ye = f(me);
            {
              var Ne = (Re) => {
                var Pe = Gp();
                y(Re, Pe);
              };
              X(Ye, (Re) => {
                n(pe) && Re(Ne);
              });
            }
            D(
              (Re) => {
                xe = Ie(me, 1, "check svelte-1v3p82v", null, xe, { on: n(pe) }), ge(me, "aria-checked", n(pe)), ge(me, "aria-label", `Tick ${Re ?? ""}`);
              },
              [() => c(n(B))]
            ), Q("click", me, (Re) => {
              Re.stopPropagation(), t.oncheck(n(B), G, Re.shiftKey);
            }), y(ie, H);
          };
          X(fe, (ie) => {
            n(i) && ie(oe);
          });
        }
        var ve = h(fe), $ = f(ve), _e = f($);
        {
          var ke = (ie) => {
            var pe = Vp(), H = f(pe);
            D(() => {
              ge(pe, "aria-label", d[n(N)]), ge(H, "d", n(N) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(ie, pe);
          };
          X(_e, (ie) => {
            n(N) && ie(ke);
          });
        }
        var le = h($, 2);
        {
          var J = (ie) => {
            var pe = Jp(), H = f(pe);
            D(
              (me) => {
                ge(pe, "aria-pressed", o() === n(B).key), L(H, me);
              },
              [() => c(n(B))]
            ), y(ie, pe);
          }, Y = (ie) => {
            var pe = Zt();
            D((H) => L(pe, H), [() => c(n(B))]), y(ie, pe);
          };
          X(le, (ie) => {
            t.screen.sheet !== !1 ? ie(J) : ie(Y, -1);
          });
        }
        var de = h(ve), re = f(de), we = h(de), Se = f(we), Ae = h(we);
        {
          var be = (ie) => {
            var pe = Zp(), H = f(pe);
            D(() => L(H, n(B).detail ?? "")), y(ie, pe);
          };
          X(Ae, (ie) => {
            t.screen.heading[1] && ie(be);
          });
        }
        D(
          (ie, pe) => {
            se = Ie(W, 1, "svelte-1v3p82v", null, se, {
              picked: o() === n(B).key,
              clickable: t.screen.sheet !== !1
            }), Ie($, 1, `mark ${n(N) ?? "" ?? ""}`, "svelte-1v3p82v"), ge($, "title", d[n(N)] ?? ""), L(re, ie), L(Se, pe);
          },
          [() => st(n(B).paths), () => An(n(B).bytes)]
        ), Q("click", W, () => t.onpick(n(B))), y(z, W);
      }), D(() => L(M, t.screen.heading[0] ?? "")), y(w, x);
    };
    X(v, (w) => {
      r().length && w(g);
    });
  }
  y(e, p), wt();
}
Rt(["click"]);
var tg = /* @__PURE__ */ Rn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), ng = /* @__PURE__ */ P('<button class="menu svelte-1q6vvua"> </button>'), rg = /* @__PURE__ */ P('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), ag = /* @__PURE__ */ P('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function xl(e, t) {
  bt(t, !0);
  let r = ae(t, "error", 3, !1), a = ae(t, "action", 3, null), s = ae(t, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  xn(() => (c(), i));
  var u = ag();
  let d;
  var p = f(u);
  {
    var v = (A) => {
      var R = tg();
      y(A, R);
    };
    X(p, (A) => {
      r() && A(v);
    });
  }
  var g = h(p, 2), w = f(g), x = h(g, 2);
  {
    var m = (A) => {
      var R = ng(), M = f(R);
      D(() => L(M, a().label)), Q("click", R, () => {
        a().run(), s()();
      }), y(A, R);
    };
    X(x, (A) => {
      a() && A(m);
    });
  }
  var k = h(x, 2);
  {
    var S = (A) => {
      var R = rg();
      Q("click", R, () => s()()), y(A, R);
    };
    X(k, (A) => {
      r() && A(S);
    });
  }
  Bt(u, (A) => Ht?.(A)), D(() => {
    d = Ie(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), L(w, t.text);
  }), _t("pointerenter", u, i), _t("pointerleave", u, c), Q("focusin", u, i), Q("focusout", u, c), lr(1, u, () => Qa, () => ({ duration: 180 })), lr(2, u, () => Qa, () => ({ duration: 120 })), y(e, u), wt();
}
Rt(["focusin", "focusout", "click"]);
var sg = /* @__PURE__ */ Rn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), og = /* @__PURE__ */ P('<button class="twisty svelte-pucy57"><!></button>'), lg = /* @__PURE__ */ P('<span class="twisty svelte-pucy57"></span>'), ig = /* @__PURE__ */ P('<span class="name root svelte-pucy57"> </span>'), cg = /* @__PURE__ */ P('<button class="name svelte-pucy57"> </button>'), ug = /* @__PURE__ */ P('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), dg = /* @__PURE__ */ P('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), fg = /* @__PURE__ */ P('<div class="note svelte-pucy57"> </div>'), vg = /* @__PURE__ */ P('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), hg = /* @__PURE__ */ P('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), pg = /* @__PURE__ */ P('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function gg(e, t) {
  bt(t, !0);
  let r = ae(t, "version", 3, 0), a = ae(t, "excludedDirs", 19, () => []), s = ae(t, "picked", 3, null), o = ae(t, "busy", 3, !1), l = /* @__PURE__ */ V(xt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ V(xt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ V(xt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ V(xt(/* @__PURE__ */ new Set()));
  async function d(k) {
    _(c, new Set(n(c)).add(k), !0);
    const S = await t.onload(k), A = new Map(n(l)), R = new Set(n(u));
    S ? (A.set(k, S), R.delete(k)) : R.add(k), _(l, A, !0), _(u, R, !0), _(c, new Set([...n(c)].filter((M) => M !== k)), !0);
  }
  function p(k) {
    if (n(i).has(k)) {
      _(i, new Set([...n(i)].filter((S) => S !== k)), !0);
      return;
    }
    _(i, new Set(n(i)).add(k), !0), n(l).has(k) || d(k);
  }
  let v = -1;
  Ct(() => {
    const k = r();
    if (k !== v) {
      v = k, n(i).has(t.root) || _(i, new Set(n(i)).add(t.root), !0);
      for (const S of n(i)) d(S);
    }
  });
  const g = /* @__PURE__ */ j(() => {
    const k = [], S = (C, K, I, z, B, G) => {
      const N = n(l).get(C), W = n(i).has(C);
      if (k.push({
        key: C,
        name: K,
        depth: I,
        paths: z,
        bytes: B,
        deeper: G,
        expanded: W,
        here: N?.here ?? null,
        truncated: !!N?.truncated,
        loading: n(c).has(C),
        failed: n(u).has(C),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: uo(a(), C)
      }), !(!W || !N))
        for (const se of N.children)
          S(se.path, se.name, I + 1, se.paths, se.bytes, se.deeper);
    }, A = n(l).get(t.root), R = A ? A.children.reduce((C, K) => C + K.paths, 0) + A.here.paths : 0, M = A ? A.children.reduce((C, K) => C + K.bytes, 0) + A.here.bytes : 0;
    return S(t.root, t.root, 0, R, M, !0), k;
  }), w = 8;
  var x = pg(), m = h(f(x), 2);
  ct(m, 17, () => n(g), (k) => k.key, (k, S) => {
    var A = hg(), R = Ve(A);
    let M;
    var C = f(R);
    let K;
    var I = h(C, 2);
    {
      var z = (we) => {
        var Se = og(), Ae = f(Se);
        {
          var be = (pe) => {
            var H = Zt("…");
            y(pe, H);
          }, ie = (pe) => {
            var H = sg(), me = f(H);
            D(() => ge(me, "d", n(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(pe, H);
          };
          X(Ae, (pe) => {
            n(S).loading ? pe(be) : pe(ie, -1);
          });
        }
        D(() => {
          ge(Se, "aria-expanded", n(S).expanded), ge(Se, "aria-label", `${n(S).expanded ? "Close" : "Open"} ${n(S).name ?? ""}`), ge(Se, "title", n(S).expanded ? "Close" : "Open");
        }), Q("click", Se, () => p(n(S).key)), y(we, Se);
      }, B = (we) => {
        var Se = lg();
        y(we, Se);
      };
      X(I, (we) => {
        n(S).deeper ? we(z) : we(B, -1);
      });
    }
    var G = h(I, 2);
    {
      var N = (we) => {
        var Se = ig(), Ae = f(Se);
        D(() => L(Ae, n(S).key)), y(we, Se);
      }, W = (we) => {
        var Se = cg(), Ae = f(Se);
        D(() => {
          ge(Se, "title", `Show the kept files in ${n(S).key ?? ""}`), L(Ae, n(S).name);
        }), Q("click", Se, () => t.onpick(n(S))), y(we, Se);
      };
      X(G, (we) => {
        n(S).depth === 0 ? we(N) : we(W, -1);
      });
    }
    var se = h(G, 2), fe = f(se), oe = h(se, 2), ve = f(oe), $ = h(oe, 2), _e = f($);
    {
      var ke = (we) => {
        var Se = ug();
        D(() => {
          Se.disabled = o() || n(S).excluded, ge(Se, "aria-label", `Exclude ${n(S).name ?? ""}`), ge(Se, "title", n(S).excluded ? "Already excluded" : `Exclude everything in ${n(S).key}, subfolders included. Saved at once.`);
        }), Q("click", Se, () => t.onexclude(n(S))), y(we, Se);
      };
      X(_e, (we) => {
        n(S).depth > 0 && we(ke);
      });
    }
    var le = h(R, 2);
    {
      var J = (we) => {
        var Se = dg();
        let Ae;
        D((be) => Ae = Lt(Se, "", Ae, be), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, w) * 11 + 24}px`
          })
        ]), y(we, Se);
      }, Y = (we) => {
        var Se = fg();
        let Ae;
        var be = f(Se);
        D(
          (ie, pe, H) => {
            Ae = Lt(Se, "", Ae, ie), L(be, `${pe ?? ""} files directly inside · ${H ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(S).depth, w) * 11 + 24}px`
            }),
            () => st(n(S).here.paths),
            () => An(n(S).here.bytes)
          ]
        ), y(we, Se);
      };
      X(le, (we) => {
        n(S).expanded && n(S).failed ? we(J) : n(S).expanded && n(S).here && n(S).here.paths > 0 && we(Y, 1);
      });
    }
    var de = h(le, 2);
    {
      var re = (we) => {
        var Se = vg();
        let Ae;
        D((be) => Ae = Lt(Se, "", Ae, be), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, w) * 11 + 24}px`
          })
        ]), y(we, Se);
      };
      X(de, (we) => {
        n(S).truncated && we(re);
      });
    }
    D(
      (we, Se, Ae) => {
        M = Ie(R, 1, "row svelte-pucy57", null, M, {
          picked: s() === n(S).key,
          gone: n(S).excluded
        }), K = Lt(C, "", K, we), L(fe, Se), L(ve, Ae);
      },
      [
        () => ({ width: `${Math.min(n(S).depth, w) * 11}px` }),
        () => st(n(S).paths),
        () => An(n(S).bytes)
      ]
    ), y(k, A);
  }), y(e, x), wt();
}
Rt(["click"]);
var mg = /* @__PURE__ */ P('<button title="Back to its default">↺</button>'), _g = /* @__PURE__ */ P('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), bg = /* @__PURE__ */ P('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), wg = /* @__PURE__ */ P('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), yg = /* @__PURE__ */ P('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), xg = /* @__PURE__ */ P('<li><code class="svelte-1hh0fwb"> </code> </li>'), kg = /* @__PURE__ */ P(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Sg = /* @__PURE__ */ P('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Eg(e, t) {
  bt(t, !0);
  const r = "photos.glass", a = [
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
        ["headerSide", "Sides", 0, (N) => Math.floor(N / 2), 1],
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
  let i = /* @__PURE__ */ V(xt(ud())), c = /* @__PURE__ */ V(!0), u = /* @__PURE__ */ V(!1), d = /* @__PURE__ */ V(xt(Ti())), p = /* @__PURE__ */ V(xt(window.innerWidth));
  const v = (N) => n(d) === "light" ? N.light : N.dark, g = (N) => N in Lr ? Lr : hr, w = (N) => `rgba(${N.r}, ${N.g}, ${N.b}, ${N.a})`, x = /* @__PURE__ */ j(() => JSON.stringify(n(i), null, 2));
  xn(() => {
    const N = localStorage.getItem(r);
    if (N)
      try {
        _(i, hs(JSON.parse(N)), !0);
        return;
      } catch {
      }
    io();
  });
  function m(N) {
    _(i, hs({ ...n(i), ...N }), !0), localStorage.setItem(r, JSON.stringify(n(i))), _(u, !1);
  }
  function k(N) {
    _(i, hs(N), !0), localStorage.setItem(r, JSON.stringify(n(i))), _(u, !1);
  }
  function S(N) {
    m({ [N]: g(N)[N] });
  }
  function A() {
    _(d, Mi(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function R() {
    await navigator.clipboard.writeText(n(x)), _(u, !0);
  }
  var M = Sg();
  let C;
  var K = f(M), I = h(f(K), 4), z = f(I), B = h(K, 2);
  {
    var G = (N) => {
      var W = kg();
      {
        const xe = (Ne, Re = vn, Pe = vn, Ge = vn) => {
          var Ze = mg();
          let Qe;
          D(() => {
            Qe = Ie(Ze, 1, "undo svelte-1hh0fwb", null, Qe, { idle: !Pe() }), ge(Ze, "aria-label", `Reset ${Re() ?? ""}`);
          }), Q("click", Ze, function(...We) {
            Ge()?.apply(this, We);
          }), y(Ne, Ze);
        };
        var se = h(f(W), 2);
        ct(se, 17, () => a, Un, (Ne, Re) => {
          var Pe = bg(), Ge = f(Pe), Ze = f(Ge), Qe = h(Ge, 2), We = f(Qe), ft = h(Qe, 2);
          ct(ft, 17, () => n(Re).rows, Un, (Pt, kt) => {
            var lt = /* @__PURE__ */ j(() => Ir(n(kt), 5));
            let it = () => n(lt)[0], ht = () => n(lt)[1], nt = () => n(lt)[2], et = () => n(lt)[3], rt = () => n(lt)[4];
            const O = /* @__PURE__ */ j(() => n(i)[it()] !== g(it())[it()]), b = /* @__PURE__ */ j(() => typeof et() == "function" ? et()(n(p)) : et());
            var F = _g();
            let ce;
            var Me = f(F), ze = f(Me), Oe = h(Me, 2), He = h(Oe, 2), ne = h(He, 2);
            xe(ne, ht, () => n(O), () => () => S(it())), D(() => {
              ce = Ie(F, 1, "row svelte-1hh0fwb", null, ce, { moved: n(O) }), L(ze, ht()), ge(Oe, "min", nt()), ge(Oe, "max", n(b)), ge(Oe, "step", rt()), ge(Oe, "aria-label", ht()), Vr(Oe, n(i)[it()]), ge(He, "min", nt()), ge(He, "max", n(b)), ge(He, "step", rt()), ge(He, "aria-label", `${ht() ?? ""} value`), Vr(He, n(i)[it()]);
            }), Q("input", Oe, (Ee) => m({ [it()]: Number(Ee.currentTarget.value) })), Q("input", He, (Ee) => m({ [it()]: Number(Ee.currentTarget.value) })), y(Pt, F);
          }), D(() => {
            L(Ze, n(Re).title), L(We, n(Re).note);
          }), y(Ne, Pe);
        });
        var fe = h(se, 2), oe = f(fe), ve = h(fe, 2), $ = f(ve), _e = h(ve, 2);
        ct(_e, 17, () => cd, Un, (Ne, Re) => {
          const Pe = /* @__PURE__ */ j(() => v(n(Re))), Ge = /* @__PURE__ */ j(() => n(i)[n(Pe)]), Ze = /* @__PURE__ */ j(() => n(Re).base[n(Pe)]);
          var Qe = yg(), We = f(Qe), ft = f(We), Pt = h(ft), kt = f(Pt), lt = h(We, 2), it = f(lt), ht = h(lt, 2);
          ct(ht, 17, () => o, Un, (O, b) => {
            var F = /* @__PURE__ */ j(() => Ir(n(b), 3));
            let ce = () => n(F)[0], Me = () => n(F)[1], ze = () => n(F)[2];
            const Oe = /* @__PURE__ */ j(() => n(Ge)[ce()] !== n(Ze)[ce()]);
            var He = wg();
            let ne;
            var Ee = f(He), Xe = f(Ee), De = h(Ee, 2), Te = h(De, 2), Ce = h(Te, 2);
            xe(Ce, Me, () => n(Oe), () => () => m({
              [n(Pe)]: { ...n(Ge), [ce()]: n(Ze)[ce()] }
            })), D(() => {
              ne = Ie(He, 1, "row svelte-1hh0fwb", null, ne, { moved: n(Oe) }), L(Xe, Me()), ge(De, "max", ze()), ge(De, "step", ze() === 1 ? 0.01 : 1), ge(De, "aria-label", `${n(d) ?? ""} ${s[n(Re).dark].title ?? ""} ${Me() ?? ""}`), Vr(De, n(Ge)[ce()]), ge(Te, "max", ze()), ge(Te, "step", ze() === 1 ? 0.01 : 1), ge(Te, "aria-label", `${n(d) ?? ""} ${s[n(Re).dark].title ?? ""} ${Me() ?? ""} value`), Vr(Te, n(Ge)[ce()]);
            }), Q("input", De, (Ue) => m({
              [n(Pe)]: {
                ...n(Ge),
                [ce()]: Number(Ue.currentTarget.value)
              }
            })), Q("input", Te, (Ue) => m({
              [n(Pe)]: {
                ...n(Ge),
                [ce()]: Number(Ue.currentTarget.value)
              }
            })), y(O, He);
          });
          var nt = h(ht, 2);
          let et;
          var rt = f(nt);
          D(
            (O, b) => {
              L(ft, `${s[n(Re).dark].title ?? ""} `), L(kt, n(d)), L(it, s[n(Re).dark].note), et = Lt(nt, "", et, O), L(rt, b);
            },
            [
              () => ({ background: w(n(Ge)) }),
              () => w(n(Ge))
            ]
          ), y(Ne, Qe);
        });
        var ke = h(_e, 2), le = h(f(ke), 4);
        let Ye;
        var J = f(le), Y = f(J), de = h(J, 2);
        xe(de, () => "Blur at the edge", () => n(i).blurEdge !== Lr.blurEdge, () => () => S("blurEdge"));
        var re = h(ke, 2), we = h(f(re), 4);
        ct(we, 21, () => l, Un, (Ne, Re) => {
          var Pe = /* @__PURE__ */ j(() => Ir(n(Re), 2));
          let Ge = () => n(Pe)[0], Ze = () => n(Pe)[1];
          var Qe = xg(), We = f(Qe), ft = f(We), Pt = h(We);
          D(() => {
            L(ft, Ge()), L(Pt, ` — ${Ze() ?? ""}`);
          }), y(Ne, Qe);
        });
        var Se = h(re, 2), Ae = h(f(Se), 4), be = f(Ae), ie = h(be, 2), pe = h(ie, 2), H = f(pe), me = h(Ae, 2);
        D(() => {
          L(oe, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), L($, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), Ye = Ie(le, 1, "row toggle svelte-1hh0fwb", null, Ye, { moved: n(i).blurEdge !== Lr.blurEdge }), Uu(Y, n(i).blurEdge), L(H, n(u) ? "Copied" : "Copy"), Vr(me, n(x));
        }), Q("click", ve, A), Q("change", Y, (Ne) => m({ blurEdge: Ne.currentTarget.checked })), Q("click", be, () => k(hr)), Q("click", ie, () => k(Lr)), Q("click", pe, R);
      }
      y(N, W);
    };
    X(B, (N) => {
      n(c) && N(G);
    });
  }
  D(() => {
    C = Ie(M, 1, "tuner svelte-1hh0fwb", null, C, { folded: !n(c) }), ge(I, "title", n(c) ? "Fold away" : "Open"), L(z, n(c) ? "–" : "+");
  }), fi("innerWidth", (N) => _(p, N, !0)), Q("click", I, () => _(c, !n(c))), y(e, M), wt();
}
Rt(["click", "input", "change"]);
function Ts(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var Tg = /* @__PURE__ */ P('<button><span class="n svelte-1n46o8q"> </span> </button>'), Mg = /* @__PURE__ */ P("<h2> </h2>"), Ag = /* @__PURE__ */ P('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Rg = /* @__PURE__ */ P('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Pg = /* @__PURE__ */ P('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Cg = /* @__PURE__ */ P('<div class="tablehead svelte-1n46o8q"><!></div>'), Lg = /* @__PURE__ */ P('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Og = /* @__PURE__ */ P("<!> <!> <!>", 1), Ng = /* @__PURE__ */ P('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Ig = /* @__PURE__ */ P('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), Dg = /* @__PURE__ */ P(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), jg = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), zg = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Fg = /* @__PURE__ */ P('<div class="empty svelte-1n46o8q"><!></div>'), qg = /* @__PURE__ */ P('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Bg = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Hg = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Kg = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), Yg = /* @__PURE__ */ P('<div class="nothing svelte-1n46o8q"><!></div>'), Ug = /* @__PURE__ */ P('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function Wg(e, t) {
  bt(t, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ V("grid"), s = /* @__PURE__ */ V(0), o = /* @__PURE__ */ V(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ V(xt([])), i = /* @__PURE__ */ V(null), c = /* @__PURE__ */ V(null), u = /* @__PURE__ */ V(xt(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ V(null), p = /* @__PURE__ */ V(null), v = /* @__PURE__ */ V(null), g = /* @__PURE__ */ V(null), w = /* @__PURE__ */ V(null), x = /* @__PURE__ */ V(!1), m = /* @__PURE__ */ V(!1), k = /* @__PURE__ */ V(!1), S = /* @__PURE__ */ V(!1), A = /* @__PURE__ */ V(xt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), R = /* @__PURE__ */ V(null), M = /* @__PURE__ */ V(null), C = /* @__PURE__ */ V(0), K = /* @__PURE__ */ V(null), I = /* @__PURE__ */ V(xt({})), z = /* @__PURE__ */ V("newest");
  const B = /* @__PURE__ */ j(() => n(z) === "newest" || n(z) === "oldest");
  let G = /* @__PURE__ */ V(xt(ad())), N = /* @__PURE__ */ V(xt(pv())), W = /* @__PURE__ */ V(null), se = /* @__PURE__ */ V(null), fe = /* @__PURE__ */ V(null), oe = /* @__PURE__ */ V(null), ve = /* @__PURE__ */ V(xt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const $ = /* @__PURE__ */ j(() => n(fe) ? n(oe) : n(se)), _e = /* @__PURE__ */ j(() => n(fe) ? n(ve) : n(A));
  let ke = /* @__PURE__ */ V(null), le = /* @__PURE__ */ V(!1), J = /* @__PURE__ */ V(xt([])), Y = /* @__PURE__ */ V(null), de = null;
  const re = /* @__PURE__ */ j(() => Qo[n(s)]), we = /* @__PURE__ */ j(() => n(re).table !== !1), Se = /* @__PURE__ */ j(() => n(we) || n(re).tree === !0), Ae = /* @__PURE__ */ j(() => n(re).sheet !== !1 && (n(c) !== null || !n(Se))), be = /* @__PURE__ */ j(() => ({
    sort: n(z),
    ...nl(n(N)),
    ...Object.fromEntries(Object.entries(n(I)).filter(([, E]) => E.length > 0))
  })), ie = /* @__PURE__ */ j(() => n(I).kind?.length ? { kind: n(I).kind } : {}), pe = /* @__PURE__ */ j(() => ({
    sort: "oldest",
    day: n(fe)?.day,
    ...nl(n(N)),
    ...n(ie)
  })), H = /* @__PURE__ */ j(() => n(N).on ? n(N).look : "plain"), me = /* @__PURE__ */ j(() => n(J).map((E) => E.key)), xe = /* @__PURE__ */ j(() => rp(n(J))), Ye = /* @__PURE__ */ j(() => Ii(n(N)));
  Ct(() => {
    n(Ye), on(() => {
      _(J, [], !0), n(
        M
        // it would bring back stacks that are gone
      )?.undo && _(M, null);
    });
  }), Ct(() => {
    n(be), on(() => {
      _(Y, null);
    });
  });
  const Ne = /* @__PURE__ */ j(() => n(a) === "grid" ? `grid:${JSON.stringify(n(be))}` : `triage:${n(s)}:${JSON.stringify(n(c))}`), Re = /* @__PURE__ */ j(() => n(re).rule === !1 || n(u).size === 0 ? [] : n(l).filter((E) => n(u).has(E.key)).map((E) => n(re).toRule(E, n(o))).filter((E) => E && Pi(n(p)?.rules ?? [], E) !== "exclude")), Pe = /* @__PURE__ */ j(() => (n(p)?.rules ?? []).filter((E) => E.decision === "exclude" && E.term?.column === "dir_under").map((E) => String(E.term.value).replace(/[\\/]+$/, "").toLowerCase())), Ge = Zu();
  function Ze(E, Z = null) {
    const { text: ye, again: Je } = Gv(E), gt = new Set(n(R)?.retries);
    Z && Je && gt.add(Z), _(R, { text: ye, retries: gt }, !0);
  }
  function Qe() {
    const { retries: E } = n(R);
    _(R, null);
    for (const Z of E) Z();
  }
  async function We(E, Z = null) {
    try {
      return n(R)?.retries.size || _(R, null), await E();
    } catch (ye) {
      return Ze(ye, Z), null;
    }
  }
  function ft(E, { undo: Z = null } = {}) {
    _(M, { text: E, undo: Z }, !0);
  }
  const Pt = () => n($)?.refresh();
  async function kt(E) {
    const Z = await E;
    return n(R)?.retries.has(Pt) && _(R, null), Z;
  }
  function lt({ error: E, ...Z }) {
    return E && Ze(E, Pt), Z;
  }
  const it = Qu(
    () => {
      _(m, !0), We(async () => {
        const E = n(c), Z = E?.at === "end" || E?.at === void 0 ? void 0 : 0, { stale: ye, value: Je } = await Ge(() => Nt.counts(E, Z));
        ye || (_(p, Je, !0), _(v, E, !0));
      }).finally(() => {
        _(m, !1);
      });
    },
    220
  );
  async function ht() {
    _(g, "loading");
    const E = await We(() => Nt.files());
    _(g, E, !0), _(x, !1), _(w, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function nt(E = !1) {
    if (n(a) !== "triage" || !n(we)) {
      _(l, [], !0);
      return;
    }
    _(S, !0);
    const Z = n(re).name === "source_folder" && n(o) ? { root: n(o) } : {};
    E && (Z.live = "1");
    const ye = await We(() => Nt.screen(n(re).name, Z));
    _(l, ye?.rows ?? [], !0), _(S, !1);
  }
  let et = !1;
  Ct(() => {
    n(s), n(a), on(() => {
      _(i, null), _(c, null), _(o, null), ce(), n(a) === "triage" && (nt(), it.now(), et || (et = !0, ht()));
    });
  }), Ct(() => {
    n(o), on(() => {
      n(a) === "triage" && (ce(), nt());
    });
  });
  async function rt() {
    await We(
      async () => {
        _(K, await Nt.facets(), !0);
      },
      rt
    );
  }
  xn(rt), Ct(() => {
    if (!n(K)) return;
    const E = n(K).stacking?.levels ?? [];
    on(() => {
      const Z = gv(n(N), E);
      Z !== n(N) && _(N, tl(Z), !0);
    });
  });
  function O(E, Z) {
    _(I, { ...n(I), [E]: Z }, !0);
  }
  function b(E) {
    if (n(re).sheet !== !1) {
      if (n(re).drill && !n(o)) {
        _(i, E.key, !0), _(
          c,
          {
            ...n(re).toRule(E, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), _(o, E.key, !0), it();
        return;
      }
      _(i, E.key, !0), _(
        c,
        {
          ...n(re).toRule(E, n(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), it();
    }
  }
  function F(E, Z, ye) {
    const Je = new Set(n(u)), gt = !Je.has(E.key), sn = ye && n(d) !== null ? n(l).findIndex((At) => At.key === n(d)) : -1, [gn, It] = sn < 0 ? [Z, Z] : sn < Z ? [sn, Z] : [Z, sn];
    for (let At = gn; At <= It; At++)
      gt ? Je.add(n(l)[At].key) : Je.delete(n(l)[At].key);
    _(u, Je, !0), _(d, E.key, !0);
  }
  function ce() {
    _(u, /* @__PURE__ */ new Set(), !0), _(d, null);
  }
  function Me(E) {
    _(c, E, !0), _(
      i,
      null
      // it no longer corresponds to a row
    ), it();
  }
  function ze(E = !1) {
    _(c, null), _(i, null), E && _(o, null), it.now();
  }
  async function Oe() {
    _(
      x,
      !0
      // the distinct-content number now says so on its face
    ), iu(C), await nt(), it.now();
  }
  async function He() {
    if (!n(c)) return;
    _(k, !0);
    const E = n(c).at === "end" ? void 0 : 0, Z = await We(() => Nt.addRule(
      {
        column: n(c).column,
        op: n(c).op,
        value: n(c).value,
        decision: n(c).decision ?? "exclude",
        note: `screen ${n(re).id} ${n(re).title}`
      },
      E
    ));
    _(k, !1), Z && (_(c, null), _(i, null), await Oe());
  }
  async function ne() {
    const E = n(Re);
    if (!E.length) {
      ce();
      return;
    }
    _(k, !0);
    for (const Z of E)
      if (!await We(() => Nt.addRule({
        column: Z.column,
        op: Z.op,
        value: Z.value,
        decision: "exclude",
        note: `screen ${n(re).id} ${n(re).title}`
      }))) break;
    _(k, !1), ce(), _(c, null), _(i, null), await Oe();
  }
  async function Ee(E) {
    if (!E || uo(n(Pe), E)) return;
    _(k, !0);
    const Z = await We(() => Nt.addRule({
      column: "dir_under",
      op: "=",
      value: E,
      decision: "exclude",
      note: `screen ${n(re).id} ${n(re).title}`
    }));
    _(k, !1), Z && await Oe();
  }
  const Xe = (E) => Ee(Ri(E.p ?? "")), De = (E) => Ee(E.key);
  async function Te(E) {
    _(k, !0), await We(() => Nt.deleteRule(E.id)), _(k, !1), await Oe();
  }
  async function Ce(E, Z) {
    _(k, !0), await We(() => Nt.moveRule(E.id, Z)), _(k, !1), await Oe();
  }
  async function Ue() {
    await We(async () => {
      _(K, await Nt.facets(), !0);
    });
  }
  async function $e(E, Z) {
    const ye = await We(() => Nt.override(E.s, Z));
    return ye ? (_(x, !0), it(), ye.decision) : E.o ?? null;
  }
  async function tt(E) {
    if (n(a) !== "grid") return Nt.page(n(c), E);
    const Z = n(Ne), ye = E ? 1e3 : 200, Je = await kt(Nt.photos({ limit: ye, ...n(be), ...E || {} }));
    return n(J).length && Z === n(Ne) && _(J, tp(n(J), Je.photos.map(Gr)), !0), Je;
  }
  const je = (E) => E.m ?? [{ id: E.id, s: E.s, w: E.w, h: E.h }];
  function Fe(E, Z, ye, Je = !1) {
    if (n(a) === "grid") {
      if (n(le) && !n(fe)) {
        if (Je && n(Y) !== null) {
          const gt = n(se)?.itemsBetween(n(Y), ye) ?? [];
          _(J, xs(n(J), gt.map(Gr), !mt(E)), !0);
        } else
          _(J, dl(n(J), Gr(E)), !0);
        _(Y, ye, !0);
        return;
      }
      Ke(E, Z, ye);
      return;
    }
    We(() => Nt.revealOrigin(E.id));
  }
  function Ke(E, Z, ye) {
    _(
      W,
      {
        name: E.k ?? null,
        frames: je(E),
        cover: E.id,
        origin: Z && Bp(Z),
        prints: Z ? Hp(Z) : /* @__PURE__ */ new Map(),
        at: ye,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const mt = (E) => n(J).some((Z) => Z.key === ts(E));
  function Tt(E, Z) {
    de = {
      from: n(J),
      adding: E === null || !mt(E)
    }, Z !== null && _(Y, Z, !0);
  }
  function St(E) {
    _(J, xs(de.from, E.map(Gr), de.adding), !0);
  }
  function zt() {
    de = null;
  }
  function Xt() {
    _(J, [], !0), _(Y, null);
  }
  function en() {
    const E = n(J);
    Xt(), !(E.length < 2) && ft("Selection cleared", {
      undo: () => {
        _(le, !0), _(J, E, !0);
      }
    });
  }
  function yt(E, Z) {
    _(le, !0), _(J, dl(n(J), Gr(E)), !0), _(Y, Z, !0);
  }
  async function Kt(E, Z = !1) {
    const ye = n(Ne), { from: Je, items: gt } = await n(se)?.dayAround(E) ?? { from: E, items: [] };
    !gt.length || ye !== n(Ne) || (_(le, !0), _(J, xs(n(J), gt.map(Gr), Z || !gt.every(mt)), !0), _(Y, Je, !0));
  }
  function Et(E, Z, ye) {
    ye || n(le) ? Kt(Z) : E && En({ day: E }, Z);
  }
  const Mt = /* @__PURE__ */ j(() => n(W) !== null && Ts(n(W).at, -1, n(_e).count, n(_e).exhausted) !== null), ee = /* @__PURE__ */ j(() => n(W) !== null && Ts(n(W).at, 1, n(_e).count, n(_e).exhausted) !== null), Le = 120;
  let Be = !1, dt = 0;
  async function Ft(E, Z = !1) {
    const ye = performance.now();
    if (!n(W) || Be || Z && ye - dt < Le) return;
    const Je = Ts(n(W).at, E, n(_e).count, n(_e).exhausted);
    if (Je !== null) {
      dt = ye, Be = !0;
      try {
        const gt = await n($)?.walkTo(Je);
        if (!gt || !n(W)) return;
        Ke(gt.item, gt.tile, Je), n(W).still = !0;
      } finally {
        Be = !1;
      }
    }
  }
  Ct(() => {
    const E = n(W)?.at;
    if (E === void 0) return;
    const Z = setTimeout(
      () => {
        for (const ye of [E + 1, E - 1]) {
          const Je = ye >= 0 && ye < n(_e).count ? n($)?.tileAt(ye)?.item : null;
          Je && (new Image().src = `/d/${Je.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(Z);
  });
  async function tn() {
    const E = n(W)?.at ?? null;
    _(W, null), await Ar(), E !== null && n($)?.focusTile(E);
  }
  function kn(E) {
    We(() => Nt.revealPhoto(E.id));
  }
  let T = /* @__PURE__ */ V(!1);
  async function q(E) {
    if (n(T)) return !1;
    _(T, !0);
    try {
      return await We(async () => (await Nt.fixStack(E), !0)) ? (n(
        fe
        // hidden, so it waits until it is shown
      ) && n(se)?.refresh(), await n($)?.refresh(), !0) : !1;
    } finally {
      _(T, !1);
    }
  }
  async function U(E, Z) {
    const { frames: ye, cover: Je, taken: gt } = n(W), sn = E === "cover" ? Qv(ye, Z) : E === "remove" ? $v(Z) : eh(ye, gt);
    if (!await q(sn) || (ft(E === "reset" && ye.length === 1 ? "Put back in its stack" : te[E]), !n(W))) return;
    const gn = E === "remove" ? ye.filter((Pn) => Pn.id !== Z.id) : ye, It = E === "cover" ? Z : gn.find((Pn) => Pn.id === Je) ?? gn[0], At = await n($)?.indexOf(It.id) ?? -1;
    if (!n(W)) return;
    if (At < 0) {
      _(W, null);
      return;
    }
    const { item: mn, tile: yr } = n($).tileAt(At);
    Ke(mn, yr, At), n(W).still = !0, n(W).taken = E === "remove" ? [...gt, Z.s] : E === "reset" ? [] : gt;
  }
  const te = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function he() {
    const [E] = n(J)[0].ids, { photos: Z } = n(xe);
    if (!await q(Zv(n(J)))) return;
    Xt(), ft(`Stacked ${st(Z)} photos`);
    const ye = await n(se)?.indexOf(E) ?? -1;
    ye >= 0 && n(se).flash(ye);
  }
  function ue(E, Z, ye, Je, gt) {
    _(ke, { item: E, tile: Z, at: ye, x: Je, y: gt }, !0);
  }
  function qe() {
    const E = n(ke)?.at ?? null;
    _(ke, null), E !== null && n($)?.focusTile(E);
  }
  function pt({ item: E, tile: Z, at: ye }) {
    return [
      {
        label: E.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ke(E, Z, ye)
      },
      ...n(fe) ? [] : [
        {
          label: "Same day",
          run: () => En({ photo: E.id }, ye)
        }
      ],
      { label: "Show in folder", run: () => kn(E) },
      ...n(fe) ? [] : [
        {
          label: mt(E) ? "Deselect" : "Select",
          run: () => yt(E, ye)
        }
      ],
      ...!n(fe) && n(B) && n(G) ? [{ label: "Select whole day", run: () => Kt(ye, !0) }] : []
    ];
  }
  const Yt = (E) => Nt.day({ photo: E, ...n(ie) }).catch(() => null), qt = (E) => location.pathname + (E ? `?day=${E}` : "");
  async function Sn(E, Z) {
    const ye = await We(() => Nt.day({ ...E, ...n(ie) }), Z);
    return ye && !ye.day && ft("That photo has no date, so it is not in any day"), ye?.day ? ye : null;
  }
  let cn = null;
  async function En(E, Z) {
    const ye = await Sn(E, () => En(E, Z));
    if (!ye || n(fe)) return;
    const Je = E.photo ?? null;
    _(W, null), cn = Z, history.pushState({ photo: Je, entered: !0 }, "", qt(ye.day)), _(fe, { ...ye, photo: Je }, !0);
  }
  async function wr(E) {
    const Z = await Sn({ day: E }, () => wr(E));
    !Z || !n(fe) || (history.replaceState({ ...history.state, photo: null }, "", qt(Z.day)), _(fe, { ...Z, photo: null }, !0));
  }
  function vt() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", qt(null)), Vt();
  }
  async function Vt() {
    _(W, null), _(ke, null), n(fe) && (_(fe, null), await Ar(), cn !== null && n(se)?.flash(cn), cn = null);
  }
  async function Yr() {
    const E = new URLSearchParams(location.search).get("day"), Z = E ? await Sn({ day: E }, Yr) : null;
    if (!Z) {
      Vt();
      return;
    }
    _(W, null), _(ke, null), _(fe, { ...Z, photo: history.state?.photo ?? null }, !0);
  }
  xn(Yr), Ct(() => {
    const E = n(fe)?.photo, Z = n(oe);
    !E || !Z || on(async () => {
      const ye = await Z.indexOf(E);
      ye < 0 || n(fe)?.photo !== E || (await Z.walkTo(ye), Z.flash(ye));
    });
  });
  const La = (E) => kt(Nt.photos({ limit: 500, ...n(pe), ...E || {} }));
  async function ji() {
    const { photos: E } = n(xe);
    try {
      await navigator.clipboard.writeText(sp(
        {
          stacking: n(N),
          sort: n(z),
          filters: n(I)
        },
        n(J)
      )), ft(`Copied the ${E === 1 ? "id" : "ids"} of ${st(E)} ${E === 1 ? "photo" : "photos"}`);
    } catch {
      _(
        R,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function zi(E) {
    E.key !== "Escape" || n(a) !== "grid" || n(W) || n(ke) || document.querySelector(".popover") || (n(fe) ? vt() : n(J).length ? en() : _(le, !1));
  }
  Ct(() => {
    document.title = n(fe) ? `${Er(n(fe).day)} · Photos` : n(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var go = Ug();
  _t("popstate", an, Yr), _t("keydown", an, zi, !0);
  var mo = Ve(go);
  {
    var Fi = (E) => {
      {
        let Z = /* @__PURE__ */ j(() => n(B) ? n(G) : null), ye = /* @__PURE__ */ j(() => n(N).on && n(J).length > 1 ? he : null);
        Yv(E, {
          get facets() {
            return n(K);
          },
          get filters() {
            return n(I);
          },
          get sort() {
            return n(z);
          },
          get byDay() {
            return n(Z);
          },
          get stacking() {
            return n(N);
          },
          get total() {
            return n(_e).total;
          },
          get tiles() {
            return n(_e).tiles;
          },
          get stacked() {
            return n(_e).stacked;
          },
          get loading() {
            return n(_e).loading;
          },
          get day() {
            return n(fe);
          },
          onday: wr,
          onleaveday: vt,
          get selecting() {
            return n(le);
          },
          get selectedTally() {
            return n(xe);
          },
          onfilter: O,
          onsort: (Je) => _(z, Je, !0),
          onbyday: (Je) => _(G, sd(Je), !0),
          onstack: (Je) => _(N, tl(Je), !0),
          onclear: () => _(I, {}, !0),
          onselecting: (Je) => {
            _(le, Je, !0), Je || en();
          },
          oncopy: ji,
          get onstackthese() {
            return n(ye);
          },
          get fixing() {
            return n(T);
          },
          ondeselect: en,
          ontriage: () => _(a, "triage")
        });
      }
    };
    X(mo, (E) => {
      n(a) === "grid" && E(Fi);
    });
  }
  var _o = h(mo, 2);
  {
    var qi = (E) => {
      Eg(E, {});
    };
    X(_o, (E) => {
      r && E(qi);
    });
  }
  var ls = h(_o, 2);
  let bo;
  var wo = f(ls);
  {
    var Bi = (E) => {
      var Z = Ng(), ye = f(Z), Je = h(ye, 4);
      ct(Je, 21, () => Qo, Un, (nn, _n, Qn) => {
        var Ot = Tg();
        let bn;
        var qn = f(Ot), cr = f(qn), Jt = h(qn, 1, !0);
        D(() => {
          bn = Ie(Ot, 1, "nav svelte-1n46o8q", null, bn, { on: Qn === n(s) }), ge(Ot, "aria-current", Qn === n(s) ? "page" : void 0), L(cr, n(_n).id), L(Jt, n(_n).title);
        }), Q("click", Ot, () => _(s, Qn, !0)), y(nn, Ot);
      });
      var gt = h(Je, 2);
      {
        var sn = (nn) => {
          var _n = Mg(), Qn = f(_n);
          D(() => L(Qn, n(re).picker)), y(nn, _n);
        };
        X(gt, (nn) => {
          n(re).picker && nn(sn);
        });
      }
      var gn = h(gt, 2);
      {
        var It = (nn) => {
          var _n = Og(), Qn = Ve(_n);
          {
            var Ot = (Jt) => {
              var un = Cg(), dn = f(un);
              {
                var Bn = (er) => {
                  var tr = Ag(), fn = Ve(tr), nr = /* @__PURE__ */ j(() => ze.bind(null, !0)), fa = h(fn, 2), va = f(fa);
                  D(() => L(va, `in ${n(o) ?? ""}`)), Q("click", fn, function(...ha) {
                    n(nr)?.apply(this, ha);
                  }), y(er, tr);
                }, $n = (er) => {
                  var tr = Pg(), fn = Ve(tr), nr = f(fn), fa = h(fn, 2);
                  {
                    var va = (ha) => {
                      var $i = Rg();
                      y(ha, $i);
                    };
                    X(fa, (ha) => {
                      n(l)[0]?.scope === "whole inventory" && ha(va);
                    });
                  }
                  D(() => L(nr, n(re).relive)), Q("click", fn, () => nt(!0)), y(er, tr);
                };
                X(dn, (er) => {
                  n(re).drill && n(o) ? er(Bn) : er($n, -1);
                });
              }
              y(Jt, un);
            };
            X(Qn, (Jt) => {
              (n(re).drill && n(o) || n(re).relive) && Jt(Ot);
            });
          }
          var bn = h(Qn, 2);
          {
            var qn = (Jt) => {
              var un = Lg();
              y(Jt, un);
            };
            X(bn, (Jt) => {
              n(S) && Jt(qn);
            });
          }
          var cr = h(bn, 2);
          {
            let Jt = /* @__PURE__ */ j(() => n(p)?.rules ?? []);
            eg(cr, {
              get rows() {
                return n(l);
              },
              get screen() {
                return n(re);
              },
              get root() {
                return n(o);
              },
              get checked() {
                return n(u);
              },
              get rules() {
                return n(Jt);
              },
              get picked() {
                return n(i);
              },
              onpick: b,
              oncheck: F
            });
          }
          y(nn, _n);
        };
        X(gn, (nn) => {
          n(we) && nn(It);
        });
      }
      var At = h(gn, 2);
      {
        var mn = (nn) => {
          gg(nn, {
            get root() {
              return ia;
            },
            get version() {
              return n(C);
            },
            get excludedDirs() {
              return n(Pe);
            },
            get picked() {
              return n(i);
            },
            get busy() {
              return n(k);
            },
            onload: (_n) => We(() => Nt.tree(_n)),
            onpick: b,
            onexclude: De
          });
        };
        X(At, (nn) => {
          n(re).tree && nn(mn);
        });
      }
      var yr = h(At, 2);
      {
        let nn = /* @__PURE__ */ j(() => n(p)?.rules ?? []), _n = /* @__PURE__ */ j(() => n(p)?.unmatched ?? null);
        ep(yr, {
          get rules() {
            return n(nn);
          },
          get unmatched() {
            return n(_n);
          },
          get busy() {
            return n(k);
          },
          ondelete: Te,
          onmove: Ce
        });
      }
      var Pn = h(yr, 2);
      Uh(Pn, { oncomplete: Ue }), Q("click", ye, () => _(a, "grid")), y(E, Z);
    };
    X(wo, (E) => {
      n(a) === "triage" && E(Bi);
    });
  }
  var Hi = h(wo, 2), yo = f(Hi);
  {
    var Ki = (E) => {
      var Z = qg(), ye = Ve(Z), Je = f(ye), gt = h(ye, 2), sn = f(gt), gn = h(gt, 2);
      nv(gn, {
        get counts() {
          return n(p);
        },
        get files() {
          return n(g);
        },
        get filesAt() {
          return n(w);
        },
        get stale() {
          return n(x);
        },
        get busy() {
          return n(m);
        },
        onfiles: ht
      });
      var It = h(gn, 2);
      {
        var At = (Ot) => {
          Nh(Ot, {});
        };
        X(It, (Ot) => {
          n(re).name === "dimensions" && Ot(At);
        });
      }
      var mn = h(It, 2);
      {
        var yr = (Ot) => {
          var bn = Ig(), qn = f(bn), cr = f(qn), Jt = h(qn, 2), un = f(Jt);
          {
            var dn = (fn) => {
              var nr = Zt("Already excluded.");
              y(fn, nr);
            }, Bn = (fn) => {
              var nr = Zt();
              D(
                (fa, va) => L(nr, `Saves ${fa ?? ""} exclude ${n(Re).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${va ?? ""}`),
                [
                  () => st(n(Re).length),
                  () => n(Re).length < n(u).size ? ` ${st(n(u).size - n(Re).length)} already excluded.` : ""
                ]
              ), y(fn, nr);
            };
            X(un, (fn) => {
              n(Re).length ? fn(Bn, -1) : fn(dn);
            });
          }
          var $n = h(Jt, 2), er = f($n), tr = h($n, 2);
          D(
            (fn, nr) => {
              L(cr, `${fn ?? ""} ticked`), $n.disabled = n(k) || !n(Re).length, L(er, nr), tr.disabled = n(k);
            },
            [
              () => st(n(u).size),
              () => n(k) ? "Saving…" : `Exclude ${st(n(Re).length)}`
            ]
          ), Q("click", $n, ne), Q("click", tr, ce), y(Ot, bn);
        };
        X(mn, (Ot) => {
          n(u).size && Ot(yr);
        });
      }
      var Pn = h(mn, 2);
      {
        let Ot = /* @__PURE__ */ j(() => n(v) === n(c) ? n(p) : null);
        Vh(Pn, {
          get candidate() {
            return n(c);
          },
          get screen() {
            return n(re);
          },
          get saving() {
            return n(k);
          },
          get counts() {
            return n(Ot);
          },
          get busy() {
            return n(m);
          },
          onedit: Me,
          onconfirm: He,
          onclear: ze
        });
      }
      var nn = h(Pn, 2);
      {
        var _n = (Ot) => {
          var bn = Dg(), qn = f(bn), cr = f(qn);
          {
            var Jt = (dn) => {
              var Bn = Zt("No kept files match.");
              y(dn, Bn);
            }, un = (dn) => {
              var Bn = Zt();
              D(($n) => L(Bn, `${$n ?? ""} files${n(A).loading ? " · loading…" : ""}`), [() => st(n(A).total ?? n(A).count)]), y(dn, Bn);
            };
            X(cr, (dn) => {
              n(A).exhausted && !n(A).count ? dn(Jt) : dn(un, -1);
            });
          }
          y(Ot, bn);
        }, Qn = (Ot) => {
          var bn = Fg(), qn = f(bn);
          {
            var cr = (un) => {
              var dn = jg();
              y(un, dn);
            }, Jt = (un) => {
              var dn = zg(), Bn = Ve(dn), $n = f(Bn), er = h(Bn, 2), tr = f(er);
              D(() => {
                L($n, `${n(re).prompt ?? ""} on the left`), L(tr, `Its files appear here${n(re).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y(un, dn);
            };
            X(qn, (un) => {
              n(re).sheet === !1 ? un(cr) : un(Jt, -1);
            });
          }
          y(Ot, bn);
        };
        X(nn, (Ot) => {
          n(Ae) ? Ot(_n) : Ot(Qn, -1);
        });
      }
      D(() => {
        L(Je, n(re).title), L(sn, n(re).blurb);
      }), y(E, Z);
    };
    X(yo, (E) => {
      n(a) === "triage" && E(Ki);
    });
  }
  var xo = h(yo, 2);
  {
    var Yi = (E) => {
      var Z = Vn(), ye = Ve(Z);
      js(ye, () => n(a), (Je) => {
        {
          let gt = /* @__PURE__ */ j(() => n(a) === "grid" ? null : n(p)?.page_paths ?? null), sn = /* @__PURE__ */ j(() => n(a) === "triage"), gn = /* @__PURE__ */ j(() => n(a) === "grid" && n(le)), It = /* @__PURE__ */ j(() => n(a) === "grid" ? n(H) : "plain"), At = /* @__PURE__ */ j(() => !n(fe)), mn = /* @__PURE__ */ j(() => n(a) === "grid" && n(B) ? n(z) : null), yr = /* @__PURE__ */ j(() => n(a) === "grid" ? ue : null);
          pn(
            yl(Je, {
              get key() {
                return n(Ne);
              },
              fetchPage: tt,
              get total() {
                return n(gt);
              },
              get triage() {
                return n(sn);
              },
              get excludedDirs() {
                return n(Pe);
              },
              get selecting() {
                return n(gn);
              },
              get selectedKeys() {
                return n(me);
              },
              get look() {
                return n(It);
              },
              get active() {
                return n(At);
              },
              get dated() {
                return n(mn);
              },
              get byDay() {
                return n(G);
              },
              onDay: Et,
              get onMenu() {
                return n(yr);
              },
              onActivate: Fe,
              onOverride: $e,
              onExcludeFolder: Xe,
              onSweepStart: Tt,
              onSweepMove: St,
              onSweepEnd: zt,
              onState: (Pn) => _(A, { ...n(A), ...lt(Pn) }, !0)
            }),
            (Pn) => _(se, Pn, !0),
            () => n(se)
          );
        }
      }), y(E, Z);
    };
    X(xo, (E) => {
      (n(Ae) || n(a) === "grid") && E(Yi);
    });
  }
  var ko = h(xo, 2);
  {
    var Ui = (E) => {
      var Z = Yg(), ye = f(Z);
      {
        var Je = (It) => {
          var At = Bg(), mn = h(Ve(At), 2);
          Q("click", mn, vt), y(It, At);
        }, gt = (It) => {
          var At = Hg(), mn = h(Ve(At), 2);
          Q("click", mn, () => _(I, {}, !0)), y(It, At);
        }, sn = /* @__PURE__ */ j(() => Object.values(n(I)).some((It) => It.length)), gn = (It) => {
          var At = Kg(), mn = h(Ve(At), 2);
          Q("click", mn, () => location.assign("/add")), y(It, At);
        };
        X(ye, (It) => {
          n(fe) ? It(Je) : n(sn) ? It(gt, 1) : It(gn, -1);
        });
      }
      y(E, Z);
    };
    X(ko, (E) => {
      n(a) === "grid" && n(_e).total === 0 && !n(_e).loading && E(Ui);
    });
  }
  var Wi = h(ko, 2);
  {
    var Gi = (E) => {
      {
        let Z = /* @__PURE__ */ j(() => JSON.stringify(n(pe)));
        pn(
          yl(E, {
            get key() {
              return n(Z);
            },
            fetchPage: La,
            get look() {
              return n(H);
            },
            onMenu: ue,
            onActivate: Fe,
            onState: (ye) => _(ve, { ...n(ve), ...lt(ye) }, !0)
          }),
          (ye) => _(oe, ye, !0),
          () => n(oe)
        );
      }
    };
    X(Wi, (E) => {
      n(fe) && E(Gi);
    });
  }
  var So = h(ls, 2);
  {
    var Xi = (E) => {
      {
        let Z = /* @__PURE__ */ j(() => n(fe) ? null : (ye) => En({ photo: ye }, n(W).at));
        Rh(E, {
          get frames() {
            return n(W).frames;
          },
          get cover() {
            return n(W).cover;
          },
          get origin() {
            return n(W).origin;
          },
          get prints() {
            return n(W).prints;
          },
          get name() {
            return n(W).name;
          },
          get still() {
            return n(W).still;
          },
          get fixing() {
            return n(T);
          },
          onfix: U,
          caption: Yt,
          get onsameday() {
            return n(Z);
          },
          get back() {
            return n(Mt);
          },
          get forward() {
            return n(ee);
          },
          onstep: Ft,
          onreveal: kn,
          onclose: tn
        });
      }
    };
    X(So, (E) => {
      n(W) && E(Xi);
    });
  }
  var Eo = h(So, 2);
  {
    var Vi = (E) => {
      {
        let Z = /* @__PURE__ */ j(() => pt(n(ke)));
        _i(E, {
          get x() {
            return n(ke).x;
          },
          get y() {
            return n(ke).y;
          },
          get items() {
            return n(Z);
          },
          onclose: qe
        });
      }
    };
    X(Eo, (E) => {
      n(ke) && E(Vi);
    });
  }
  var To = h(Eo, 2);
  let Mo;
  var Ao = f(To);
  {
    var Ji = (E) => {
      {
        let Z = /* @__PURE__ */ j(() => n(R)?.text), ye = /* @__PURE__ */ j(() => n(R)?.retries.size ? { label: "Try again", run: Qe } : null);
        xl(E, {
          error: !0,
          get text() {
            return n(Z);
          },
          get action() {
            return n(ye);
          },
          onclose: () => _(R, null)
        });
      }
    };
    X(Ao, (E) => {
      n(R) && E(Ji);
    });
  }
  var Zi = h(Ao, 2);
  {
    var Qi = (E) => {
      var Z = Vn(), ye = Ve(Z);
      js(ye, () => n(M), (Je) => {
        {
          let gt = /* @__PURE__ */ j(() => n(M)?.text), sn = /* @__PURE__ */ j(() => n(M)?.undo ? { label: "Undo", run: n(M).undo } : null);
          xl(Je, {
            get text() {
              return n(gt);
            },
            get action() {
              return n(sn);
            },
            onclose: () => _(M, null)
          });
        }
      }), y(E, Z);
    };
    X(Zi, (E) => {
      n(M) && E(Qi);
    });
  }
  D(() => {
    bo = Ie(ls, 1, "shell", null, bo, { bare: n(a) === "grid" }), Mo = Ie(To, 1, "status", null, Mo, {
      beside: n(a) === "triage",
      above: n(a) === "grid" && (n(W) || n(le) && !n(fe))
    });
  }), y(e, go), wt();
}
Rt(["click"]);
Qd();
io();
Mu(location.pathname === "/add" ? Zf : Wg, { target: document.getElementById("app") });
